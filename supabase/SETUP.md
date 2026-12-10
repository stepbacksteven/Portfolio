# MarketSim shared backend setup

The current site is a static GitHub Pages app. This database is the server-side part required for shared usernames, persistent cash and holdings, shared prices, and a market that continues while nobody has the page open.

## Create the backend

1. Create a Supabase project.
2. In Authentication settings, enable Anonymous Sign-ins. Players will only enter a username in MarketSim. Supabase keeps the anonymous session in that browser.
3. Open the SQL Editor and run the complete `schema.sql` file in this folder.
4. Check the Cron page after running the SQL. It should show a job named `marketsim-global-market-tick` running every second. One-second schedules require a compatible Supabase Postgres version (15.1.1.61 or later).
5. In Project Settings, copy the Project URL and the Publishable key. The publishable key is designed for browser use. Do not copy or share the service-role key.

## What the schema provides

- A unique public username and a starting balance of $10,000 in virtual cash.
- Persistent player cash, share quantities, and average purchase prices.
- One shared price for each fictional company.
- Atomic buy and sell functions. Every trade moves the shared stock price, so all players see the same movement.
- A public leaderboard limited to the top 100 players.
- A server-side market function scheduled once per second. It continues to run without an open browser and rolls into the next 6.5-hour simulated session automatically.
- Realtime publication for stock prices and the shared market clock.

## Provider terms and project ownership

Supabase describes its platform as primarily for business and professional use, rather than personal, family, or household use. Check that the intended project use fits the current terms before creating a project. A parent, guardian, school, or organization should manage any project account and billing where required. Do not share service-role keys or database passwords.

## Important account limitation

With username-only registration, the browser's anonymous session is the identity. It survives refreshes and reopening the same browser while its site data remains intact. Clearing browser data or changing devices loses that anonymous identity. A username alone cannot prove that someone is the original owner, so this setup does not provide account recovery or protection against someone trying to claim a familiar username elsewhere.

## Final connection step

After the project and SQL setup are complete, provide the Project URL and Publishable key. Those two values are public client configuration. Never provide a service-role key or database password. The website still needs its browser connection code configured and tested against your project before shared mode can be considered active.
