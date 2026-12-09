# MKVFix website

Static GitHub Pages site for the MKVFix Mac app. The page structure matches the Not Another Sudoku site.

| App Store Connect field | Path |
| --- | --- |
| Privacy Policy URL | `/` |
| Support URL | `/support.html` |
| Marketing URL | `/marketing/` |

The marketing screenshots were captured in MKVFix with synthetic sample media. The WebP images link to their full-size versions.

For a local preview, run `python3 -m http.server 8000 --directory website` from the MKVFix checkout, then open `http://localhost:8000/marketing/`.

Publish the contents of this directory at the root of a dedicated GitHub repository. In **Settings → Pages**, select **Deploy from a branch**, then select the default branch and **/ (root)**. Use the site URL from GitHub Pages as the base URL for all three App Store Connect fields.
