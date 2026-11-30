# Download and install

This chapter matches the public `_nolic` release package we actually ran. For the exact version, use [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) and the in-app About page.

## Get the package

On [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest), download the zip for your system from the **latest** release. File names usually look like `ErraticGopher-<tag>-<platform>_nolic.zip`, where `<tag>` is whatever the Releases page shows:

| Platform | Typical asset name |
|------|------|
| Linux x86_64 | `ErraticGopher-<tag>-linux-amd64_nolic.zip` |
| macOS Apple Silicon | `ErraticGopher-<tag>-macos-arm64_nolic.zip` |
| Windows x86_64 | `ErraticGopher-<tag>-windows-amd64_nolic.zip` |

The release page also provides `SHA256SUMS.txt`. You should verify the checksum after download.

A Linux package typically contains:

```text
ErraticGopher                 # main binary
browser/                      # bundled headless Chrome runtime
  chrome-headless-shell
  ...
```

**The current public `_nolic` package does not need a license file, and there is no login page after start.** Open a browser and you are in the UI. If you received a different edition, follow its About page and startup prompts.

## Start (recommended: localhost only)

```bash
unzip ErraticGopher-<tag>-linux-amd64_nolic.zip
cd <extracted-directory>
chmod +x ErraticGopher
EG_WEB_ADDR=127.0.0.1:8963 ./ErraticGopher
```

Open [http://127.0.0.1:8963/](http://127.0.0.1:8963/) in a browser. On a successful start the terminal prints the listen address and whether the server is in open mode or token mode. The footer shows “server mode”; the current version appears in the corner.

On Windows and macOS, unzip and run the main binary the same way, using the same environment variables to control the listen address.

## Environment variables

| Variable | Meaning |
|------|------|
| `EG_WEB_ADDR` | Listen address, e.g. `127.0.0.1:8963`. If unset, the default is `0.0.0.0:8963` (all interfaces) |
| `EG_WEB_TOKEN` | Optional access token. If unset, the server runs in open mode with no login |

::: danger Do not expose open mode to the public internet
By default the server may authenticate no one and listen on every interface. Anyone who can reach the port can operate this host. For local use, set `EG_WEB_ADDR=127.0.0.1:8963`. If you must allow remote access, set `EG_WEB_TOKEN` and restrict sources with a firewall or reverse proxy.
:::

## Data directory

The process writes data in its **working directory**. You will typically see:

- `global.db` — global settings, project list, fingerprints, and other configuration
- Project data directories
- `.web-static/` — frontend assets unpacked at runtime
- `.eg-instance.lock` — single-instance lock

Always start from the same directory, or it will look as if your projects disappeared. Do not commit a data directory that contains secrets, and do not share it with people who should not have it.

## First launch

This public package goes straight to the home page. No activation code or license file is required. If the page is blank, confirm the address and port printed in the terminal are `8963`, and check that nothing else is bound to that port. See [Troubleshooting](/en/advanced/troubleshooting) for more cases.
