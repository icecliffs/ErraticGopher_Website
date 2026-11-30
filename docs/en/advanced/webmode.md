# Web service mode

The public `_nolic` package we actually used starts as a web service. The terminal prints the listen address, and you open it in a browser. The footer shows “server mode”.

## Address and port

The default port is **8963**. Prefer localhost only:

```bash
EG_WEB_ADDR=127.0.0.1:8963 ./ErraticGopher
```

Then open [http://127.0.0.1:8963/](http://127.0.0.1:8963/).

If you leave `EG_WEB_ADDR` unset, the process listens on `0.0.0.0:8963` (all interfaces) in open mode (no token). That is not suitable for untrusted networks.

Optional `EG_WEB_TOKEN` requires a token. If it is unset, there is no login. This package has no separate username / password page.

See [Download and install](/en/download).

## Recommendations

- Local use: always set `EG_WEB_ADDR=127.0.0.1:8963`
- If colleagues must open the UI on a shared server: set a token and restrict sources with a firewall
- Data is still written in the launch directory; make sure everyone understands that before you share the directory

Older documents that mentioned a default `:8080` or a setting that had to be turned on manually do not match the public package we ran. Follow this chapter.
