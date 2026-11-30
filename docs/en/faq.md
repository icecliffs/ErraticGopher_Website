# FAQ

## Does this version need a license file or a login?

The public `_nolic` package we ran **does not** need a license file and **has no** username / password login page. Unzip, start, and open a browser. If you received a different edition, follow its About page and startup prompts.

## What is the default address?

The web UI default port is `8963`. Prefer `EG_WEB_ADDR=127.0.0.1:8963`, then open [http://127.0.0.1:8963/](http://127.0.0.1:8963/). `EG_WEB_TOKEN` is optional and adds an access token.

## Why do older documents use a different product name?

Those names and older edition labels are outdated. Follow **ErraticGopher** and the Gh0xE9 (Zongguan Entropy Lab) build line on the About page, and the version shown on [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest).

## Can I switch the UI to English or Korean?

Yes. Open System settings → Appearance & language, then choose English or 한국어. The screenshots in this manual were captured in Simplified Chinese.

## Why does the home page show 13789 fingerprints while total vulnerabilities is 0?

13789 is the size of the built-in fingerprint library at capture time; the vulnerability total counts findings already archived in projects. Zero findings is normal when no tasks have been launched.

## Why are there no exploit or scan procedures in the manual?

This manual covers install, UI, and workflow only. Any scan, mapping, or agent task must stay on written-authorization targets, and you start those tasks yourself in the UI. We do not document exploit steps, payloads, or unauthorized testing methods.

## Why is there no CyberChef screenshot?

That tab did not finish rendering during the walkthrough, so there is no screenshot and we do not invent a description. Use the interface you see locally. The Data processing tab is documented instead.
