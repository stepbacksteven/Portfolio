-- MarketSim shared simulation database
-- Run this file once in the Supabase SQL Editor after enabling Anonymous Sign-ins.

create extension if not exists pg_cron with schema pg_catalog;

create table if not exists public.market_state (
  id boolean primary key default true check (id),
  day_number integer not null default 1,
  tick_in_day integer not null default 0,
  updated_at timestamptz not null default clock_timestamp()
);

insert into public.market_state (id, day_number, tick_in_day)
values (true, 1, 0)
on conflict (id) do nothing;

create table if not exists public.market_stocks (
  ticker text primary key,
  name text not null,
  sector text not null,
  price numeric(16,6) not null check (price > 0),
  previous_price numeric(16,6) not null check (previous_price > 0),
  volatility numeric(10,8) not null default 0.02,
  beta numeric(10,4) not null default 1,
  drift numeric(12,8) not null default 0,
  day_open numeric(16,6) not null,
  day_high numeric(16,6) not null,
  day_low numeric(16,6) not null,
  updated_at timestamptz not null default clock_timestamp()
);

insert into public.market_stocks
  (ticker, name, sector, price, previous_price, volatility, beta, drift, day_open, day_high, day_low)
values
  ('APEX',  'Apex Technologies', 'Technology',       142.80, 142.80, 0.019, 1.25,  0.0005, 142.80, 142.80, 142.80),
  ('NVDA',  'Nova Dynamics',     'Semiconductors',   218.35, 218.35, 0.027, 1.55,  0.0007, 218.35, 218.35, 218.35),
  ('HLTH',  'Helix Health',      'Healthcare',        86.42,  86.42, 0.012, 0.72,  0.0002,  86.42,  86.42,  86.42),
  ('GRNW',  'Greenway Energy',   'Clean Energy',      54.76,  54.76, 0.023, 1.18,  0.0003,  54.76,  54.76,  54.76),
  ('NORTH', 'Northstar Retail',  'Consumer',          72.19,  72.19, 0.014, 0.83,  0.0001,  72.19,  72.19,  72.19),
  ('PION',  'Pioneer Finance',  'Financials',       109.60, 109.60, 0.016, 1.02,  0.0002, 109.60, 109.60, 109.60),
  ('ORBT',  'Orbit Logistics',   'Industrials',       38.55,  38.55, 0.021, 1.12, -0.0001,  38.55,  38.55,  38.55),
  ('LUMA',  'Luma Media',        'Communication',    64.28,  64.28, 0.022, 1.30,  0.0002,  64.28,  64.28,  64.28)
on conflict (ticker) do nothing;

create table if not exists public.daily_candles (
  ticker text not null references public.market_stocks(ticker) on delete cascade,
  day_number integer not null,
  open numeric(16,6) not null,
  high numeric(16,6) not null,
  low numeric(16,6) not null,
  close numeric(16,6) not null,
  primary key (ticker, day_number)
);

create table if not exists public.player_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null check (char_length(username) between 3 and 16),
  cash numeric(16,2) not null default 10000 check (cash >= 0),
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp()
);

create unique index if not exists player_profiles_username_lower_uq
  on public.player_profiles (lower(username));

create table if not exists public.player_holdings (
  user_id uuid not null references public.player_profiles(user_id) on delete cascade,
  ticker text not null references public.market_stocks(ticker),
  shares integer not null check (shares > 0),
  average_cost numeric(16,6) not null check (average_cost > 0),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, ticker)
);

create table if not exists public.market_trades (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.player_profiles(user_id) on delete cascade,
  ticker text not null references public.market_stocks(ticker),
  side text not null check (side in ('buy', 'sell')),
  shares integer not null check (shares > 0),
  execution_price numeric(16,6) not null check (execution_price > 0),
  total numeric(16,2) not null check (total >= 0),
  realized_pl numeric(16,2),
  executed_at timestamptz not null default clock_timestamp()
);

create index if not exists market_trades_user_time_idx
  on public.market_trades (user_id, executed_at desc);

-- Advance the shared market by one simulated second.
-- One market session contains 23,400 seconds (6.5 hours). Sessions roll
-- forward automatically, so the market does not depend on an open browser.
create or replace function public.advance_market()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  state_row public.market_state%rowtype;
  stock_row public.market_stocks%rowtype;
  price_change numeric;
  next_price numeric;
begin
  select * into state_row
  from public.market_state
  where id = true
  for update;

  if not found then
    insert into public.market_state (id, day_number, tick_in_day)
    values (true, 1, 0)
    returning * into state_row;
  end if;

  for stock_row in
    select * from public.market_stocks order by ticker for update
  loop
    price_change :=
      (stock_row.drift / 10000.0)
      + ((stock_row.price / greatest(stock_row.previous_price, 0.01) - 1) * 0.0008)
      + ((random() - 0.5) * stock_row.volatility * 0.012);

    price_change := greatest(-0.001, least(0.001, price_change));
    next_price := greatest(0.75, stock_row.price * (1 + price_change));

    update public.market_stocks
    set previous_price = stock_row.price,
        price = next_price,
        day_high = greatest(stock_row.day_high, next_price),
        day_low = least(stock_row.day_low, next_price),
        updated_at = clock_timestamp()
    where ticker = stock_row.ticker;
  end loop;

  if state_row.tick_in_day >= 23399 then
    insert into public.daily_candles (ticker, day_number, open, high, low, close)
    select ticker, state_row.day_number, day_open, day_high, day_low, price
    from public.market_stocks
    on conflict (ticker, day_number) do update
      set open = excluded.open,
          high = excluded.high,
          low = excluded.low,
          close = excluded.close;

    update public.market_stocks
    set day_open = price,
        day_high = price,
        day_low = price;

    update public.market_state
    set day_number = state_row.day_number + 1,
        tick_in_day = 0,
        updated_at = clock_timestamp()
    where id = true;
  else
    update public.market_state
    set tick_in_day = state_row.tick_in_day + 1,
        updated_at = clock_timestamp()
    where id = true;
  end if;
end;
$$;

-- Create a username-only player identity on top of a Supabase anonymous session.
-- The browser session acts as the account identity. A username is a public label.
create or replace function public.register_player(p_username text)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  current_user_id uuid := auth.uid();
  clean_username text := btrim(p_username);
  profile_row public.player_profiles%rowtype;
begin
  if current_user_id is null then
    raise exception 'Sign in before registering a username.';
  end if;

  if clean_username !~ '^[A-Za-z0-9_]{3,16}$' then
    raise exception 'Use 3 to 16 letters, numbers, or underscores.';
  end if;

  select * into profile_row
  from public.player_profiles
  where user_id = current_user_id;

  if found then
    return jsonb_build_object('username', profile_row.username, 'cash', profile_row.cash);
  end if;

  insert into public.player_profiles (user_id, username, cash)
  values (current_user_id, clean_username, 10000)
  returning * into profile_row;

  return jsonb_build_object('username', profile_row.username, 'cash', profile_row.cash);
exception
  when unique_violation then
    raise exception 'That username is already taken. Choose another one.';
end;
$$;

-- Read-only public leaderboard. Only username and simulated portfolio totals are returned.
create or replace function public.get_leaderboard()
returns table (
  username text,
  portfolio_value numeric,
  profit_loss numeric,
  return_percent numeric
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.username,
    round(p.cash + coalesce(sum(h.shares * s.price), 0), 2) as portfolio_value,
    round(p.cash + coalesce(sum(h.shares * s.price), 0) - 10000, 2) as profit_loss,
    round(((p.cash + coalesce(sum(h.shares * s.price), 0)) / 10000 - 1) * 100, 2) as return_percent
  from public.player_profiles p
  left join public.player_holdings h on h.user_id = p.user_id
  left join public.market_stocks s on s.ticker = h.ticker
  group by p.user_id, p.username, p.cash, p.created_at
  order by portfolio_value desc, p.created_at asc
  limit 100;
$$;

-- Execute a buy or sell atomically. Each completed trade also moves the
-- shared stock price, so every player's holdings use the same market price.
create or replace function public.place_market_trade(
  p_ticker text,
  p_side text,
  p_shares integer
)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  current_user_id uuid := auth.uid();
  profile_row public.player_profiles%rowtype;
  stock_row public.market_stocks%rowtype;
  holding_row public.player_holdings%rowtype;
  execution_price numeric;
  order_total numeric;
  realized numeric := 0;
  impact numeric;
  updated_price numeric;
begin
  if current_user_id is null then
    raise exception 'Sign in before trading.';
  end if;

  if p_side is null or p_side not in ('buy', 'sell') then
    raise exception 'Choose buy or sell.';
  end if;

  if p_shares is null or p_shares < 1 or p_shares > 100000 then
    raise exception 'Enter a valid share quantity.';
  end if;

  select * into profile_row
  from public.player_profiles
  where user_id = current_user_id
  for update;

  if not found then
    raise exception 'Register a username before trading.';
  end if;

  select * into stock_row
  from public.market_stocks
  where ticker = p_ticker
  for update;

  if not found then
    raise exception 'That company does not exist.';
  end if;

  execution_price := stock_row.price;
  order_total := round(execution_price * p_shares, 2);

  if p_side = 'buy' then
    if profile_row.cash < order_total then
      raise exception 'Not enough virtual cash for this order.';
    end if;

    insert into public.player_holdings as existing_holding
      (user_id, ticker, shares, average_cost)
    values (current_user_id, p_ticker, p_shares, execution_price)
    on conflict (user_id, ticker) do update
      set average_cost =
            ((existing_holding.shares * existing_holding.average_cost)
             + (excluded.shares * excluded.average_cost))
            / (existing_holding.shares + excluded.shares),
          shares = existing_holding.shares + excluded.shares,
          updated_at = clock_timestamp();

    update public.player_profiles
    set cash = cash - order_total,
        updated_at = clock_timestamp()
    where user_id = current_user_id;
  else
    select * into holding_row
    from public.player_holdings
    where user_id = current_user_id and ticker = p_ticker
    for update;

    if not found or holding_row.shares < p_shares then
      raise exception 'You do not own enough shares to sell.';
    end if;

    realized := round((execution_price - holding_row.average_cost) * p_shares, 2);

    if holding_row.shares = p_shares then
      delete from public.player_holdings
      where user_id = current_user_id and ticker = p_ticker;
    else
      update public.player_holdings
      set shares = shares - p_shares,
          updated_at = clock_timestamp()
      where user_id = current_user_id and ticker = p_ticker;
    end if;

    update public.player_profiles
    set cash = cash + order_total,
        updated_at = clock_timestamp()
    where user_id = current_user_id;
  end if;

  impact := least(0.001, greatest(0.00001, p_shares * stock_row.volatility / 50000.0));
  if p_side = 'sell' then
    impact := -impact;
  end if;

  updated_price := greatest(0.75, execution_price * (1 + impact));

  update public.market_stocks
  set previous_price = price,
      price = updated_price,
      day_high = greatest(day_high, updated_price),
      day_low = least(day_low, updated_price),
      updated_at = clock_timestamp()
  where ticker = p_ticker;

  insert into public.market_trades
    (user_id, ticker, side, shares, execution_price, total, realized_pl)
  values
    (current_user_id, p_ticker, p_side, p_shares, execution_price, order_total,
     case when p_side = 'sell' then realized else null end);

  return jsonb_build_object(
    'ticker', p_ticker,
    'side', p_side,
    'shares', p_shares,
    'execution_price', execution_price,
    'total', order_total,
    'realized_pl', realized,
    'updated_price', updated_price
  );
end;
$$;

alter table public.market_state enable row level security;
alter table public.market_stocks enable row level security;
alter table public.daily_candles enable row level security;
alter table public.player_profiles enable row level security;
alter table public.player_holdings enable row level security;
alter table public.market_trades enable row level security;

drop policy if exists "Market state readable by signed-in players" on public.market_state;
create policy "Market state readable by signed-in players"
  on public.market_state for select to authenticated using (true);

drop policy if exists "Market prices readable by signed-in players" on public.market_stocks;
create policy "Market prices readable by signed-in players"
  on public.market_stocks for select to authenticated using (true);

drop policy if exists "Daily candles readable by signed-in players" on public.daily_candles;
create policy "Daily candles readable by signed-in players"
  on public.daily_candles for select to authenticated using (true);

drop policy if exists "Players can read their own profile" on public.player_profiles;
create policy "Players can read their own profile"
  on public.player_profiles for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Players can read their own holdings" on public.player_holdings;
create policy "Players can read their own holdings"
  on public.player_holdings for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Players can read their own trades" on public.market_trades;
create policy "Players can read their own trades"
  on public.market_trades for select to authenticated using (auth.uid() = user_id);

grant select on public.market_state, public.market_stocks, public.daily_candles to authenticated;
grant select on public.player_profiles, public.player_holdings, public.market_trades to authenticated;
revoke all on function public.advance_market() from public, anon, authenticated;
revoke all on function public.register_player(text) from public, anon;
revoke all on function public.get_leaderboard() from public, anon;
revoke all on function public.place_market_trade(text, text, integer) from public, anon;

grant execute on function public.register_player(text) to authenticated;
grant execute on function public.get_leaderboard() to authenticated;
grant execute on function public.place_market_trade(text, text, integer) to authenticated;

-- Publish the shared price and market clock tables to Supabase Realtime.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'market_stocks'
    ) then
      alter publication supabase_realtime add table public.market_stocks;
    end if;

    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'market_state'
    ) then
      alter publication supabase_realtime add table public.market_state;
    end if;
  end if;
end;
$$;

-- Restart this named job cleanly if this script is run again.
select cron.unschedule(jobid)
from cron.job
where jobname = 'marketsim-global-market-tick';

select cron.schedule(
  'marketsim-global-market-tick',
  '1 second',
  'select public.advance_market();'
);
