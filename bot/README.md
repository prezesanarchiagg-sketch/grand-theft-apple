# Grand Theft Apple, the Discord bot

Commands: `/play` `/ask` `/drop` `/squad` `/car` `/gun` `/challenge` `/help`. It also posts in a channel called `#area-51` five minutes before every drop.

It runs on Cloudflare's free plan, so no computer has to stay on.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/prezesanarchiagg-sketch/grand-theft-apple/tree/main/bot)

1. In the [Discord developer portal](https://discord.com/developers/applications) press **New Application** and give it a name. Open **Bot**, press **Reset Token** and copy the token.
2. Press the button above, sign in, paste the token into **DISCORD_TOKEN** and press deploy.
3. Open the address of your new Worker and press **Connect the bot**, then **Add to my server**.
4. In your server, make a channel called `#area-51`.

Keep the token secret. Anybody who has it controls the bot. If it leaks, press Reset Token again and put the new one into Cloudflare.

Not connected to or approved by Rockstar Games, Take-Two, Apple Inc. or Discord.
