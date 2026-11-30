# Fingerprints

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

Global Fingerprint management maintains Web application / CMS fingerprints. The top of the page shows totals for all fingerprints, built-in rules, and custom rules. During our walkthrough the UI showed **13,789** built-in fingerprints and 0 custom ones — that count is the library size at capture time.

There are three tabs: **Custom fingerprints**, **Built-in library**, and **Match test**.

## Custom fingerprints

The custom list can be filtered by CMS / product, source, rule, location, and method, and you can add a fingerprint. The list is empty until you add one.

![Custom fingerprints](/screenshots/03-fingerprint-custom.png)

## Built-in library

The built-in library lets you browse and filter rules that ship with the product, so you do not have to write everything from scratch.

![Built-in fingerprint library](/screenshots/04-fingerprint-builtin.png)

## Match test

Match test lets you validate a response or a rule locally, which helps check whether a custom fingerprint hits as expected. Only use samples you are allowed to test.

![Match test](/screenshots/05-fingerprint-match-test.png)
