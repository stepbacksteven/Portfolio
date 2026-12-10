# MarketSim online backend

The live MarketSim site is a static GitHub Pages app connected to Supabase.

## Current architecture

- Supabase Auth uses verified email accounts. A username is claimed once in a global registry and cannot be reused, including after account deletion.
- Player cash, holdings, and trades are stored in Postgres and tied to the authenticated Supabase user ID.
- All players read the same 15 simulated company prices.
- Buy and sell orders run through a server-side database function. The server checks the account, available cash or shares, and market session, then commits the portfolio and trade updates atomically.
- Supabase Cron calls the market engine every second. The engine only changes prices during the regular US exchange session, 9:30 a.m. to 4:00 p.m. America/New_York, with configured holidays and early closes.
- One combined market snapshot is published through Supabase Realtime every five seconds. The browser also refreshes as a fallback.
- Learning progress is saved locally in the current browser. Player cash, holdings, trade records, prices, and leaderboard data are server-backed.

## Supabase project

Project ref: `fjctegpiyojvpcptxnsk`

The migrations `marketsim_shared_backend_v2`, `fix_market_session_function_variable`, and `serialize_market_engine_and_trade_locks` have already been applied to the connected project. Do not run the old SQL from an earlier version of this file over the live database.

## Required Auth URL settings

In Supabase Dashboard, open Authentication, then URL Configuration.

Set Site URL to:

`https://stepbacksteven.github.io/Portfolio/`

Add this exact Redirect URL:

`https://stepbacksteven.github.io/Portfolio/`

Email sign-up uses email confirmation when the project's email provider requires it. A player confirms the email, returns to MarketSim, and signs in to finish claiming their username.

Keep anonymous sign-ins disabled. MarketSim rejects anonymous accounts for player registration and trading.

## Client configuration

`backend-config.js` contains the Project URL and Publishable Key. The publishable key is intended for browser use. Never put a Secret Key, service-role key, or database password in this file or any other public GitHub file.

## Database objects

- `market_calendar`: exchange holidays and early closes.
- `market_stocks`: shared simulated stock prices and daily ranges.
- `market_state`: shared session state and Realtime snapshot.
- `daily_candles`: completed daily OHLC records.
- `player_profiles`: cash and globally unique username.
- `username_registry`: permanent username reservations.
- `player_holdings`: each player's shares and average cost.
- `market_trades`: server-recorded trade history.

## Important limitations

A verified email account and a unique username prevent two profiles from sharing the same Auth identity or username. They cannot prove that one human has only one email address. Do not collect government ID or sensitive personal information for this educational simulator.

The stock prices are generated simulation prices, not live exchange quotes. The schedule follows US regular-session hours. The current holiday calendar is seeded through 2028 and must be extended for later years.

Supabase Free projects may pause after extended inactivity. Check the current Supabase plan limits before relying on uninterrupted operation. A paused project cannot run the market engine until it is restored.
