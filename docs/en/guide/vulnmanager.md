# Vulnerability library

::: info About the screenshots
These screenshots were captured in the Simplified Chinese UI. Any version watermark reflects the build at capture time; check the in-app About page and [GitHub Releases](https://github.com/Gh0xE9/ErraticGopher/releases/latest) for the current version.
:::

The global Vulnerability library is a local knowledge base for Markdown / HTML / PDF documents you prepare, plus Nuclei templates. It is not the same page as in-project [Vulnerability management](/en/guide/vulnreports): the library is a document index, the other page is the current project's findings ledger.

You can switch between “Documents” and “Nuclei templates”, and search by product / system or CVE-style keywords. If paths are not configured and no index has been built, counts stay at 0 and the list says there are no matching documents.

![Vulnerability library](/screenshots/06-vulnmanager.png)

## Path settings

“Path settings” in the top right points at document directories and Nuclei-related paths, and whether those indexes are enabled. Save, then run “Start indexing”. The screenshots in this manual do not contain real paths.

![Library path settings](/screenshots/07-vulnmanager-path-settings.png)

## Nuclei templates

The Nuclei tab shows statistics for indexed templates. You still need to point at a template directory in path settings first.

![Nuclei template view](/screenshots/08-vulnmanager-nuclei.png)

::: tip
The library only helps you search material you already keep locally. This manual does not explain how to write or run attack templates.
:::
