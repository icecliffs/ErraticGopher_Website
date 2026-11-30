# Troubleshooting

These issues are about install, startup, and the UI, not about how to test a target.

## The browser cannot open the UI

- Confirm the process is still running and that the address in the terminal matches what you visit
- The default port is `8963`, not 8080
- If you set `EG_WEB_ADDR=127.0.0.1:8963`, visit [http://127.0.0.1:8963/](http://127.0.0.1:8963/), not a LAN IP
- Check whether another program is already using port 8963

## The process exits immediately

The program uses `.eg-instance.lock` to stay single-instance. If a previous run did not exit cleanly, the lock file may remain in the launch directory. After you confirm no other ErraticGopher process is running, delete the lock file and start again.

## Projects or settings are missing

Data is written in the **working directory at start** (`global.db` and so on). Starting from a different directory looks like an empty project list. Go back to the original directory.

## The agent cannot chat

Under [System settings → LLM configuration](/en/guide/settings#llm-configuration), confirm at least one endpoint is filled in and tested, and that the model supports the calling style you need. Do not send keys to a public channel.

## Space mapping says the API key is missing

Finish [System settings → Space mapping](/en/guide/settings#space-mapping) with your own platform key, then query in the project. Stay inside the authorization scope.

## The vulnerability library has no documents

Set a local directory in Path settings, then run indexing. A count of 0 is normal before that.

## Mini-program decompile shows no packages

The page depends on a local cache path. Open Mini-program settings to confirm the directory, or confirm this machine actually has a cache you may analyze.

## The CyberChef tab is blank

The CyberChef tab did not finish rendering during the walkthrough for this manual. That does not block the Data processing tab. Try a refresh, or use Data processing to tidy text first.
