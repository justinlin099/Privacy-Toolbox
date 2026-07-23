# Production deployment

The ecosystem uses independent GitHub Pages deployments so each product can ship, cache, and rank independently. GitHub Pages is configured with `build_type: workflow` for every repository.

## Cloudflare DNS records

Create these records in the `justinl.in` Cloudflare zone:

| Type | Name | Target | Proxy status | TTL |
| --- | --- | --- | --- | --- |
| CNAME | `tools` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `dev` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `document` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `image` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `media` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `text` | `justinlin099.github.io` | DNS only | Auto |
| CNAME | `utility` | `justinlin099.github.io` | DNS only | Auto |

Keep the records DNS-only until GitHub reports that the DNS check is successful and provisions the TLS certificate. Then enable **Enforce HTTPS** in each repository under **Settings → Pages**. Cloudflare proxying can be evaluated later, but is not required for GitHub Pages or the privacy-first client-side architecture.

Direct Pages settings links:

- [Privacy Toolbox](https://github.com/justinlin099/Privacy-Toolbox/settings/pages)
- [Developer Tools](https://github.com/justinlin099/Developer-Tools/settings/pages)
- [Document Tools](https://github.com/justinlin099/Document-Tools/settings/pages)
- [Image Tools](https://github.com/justinlin099/Image-Tools/settings/pages)
- [Media Tools](https://github.com/justinlin099/Media-Tools/settings/pages)
- [Text Tools](https://github.com/justinlin099/Text-Tools/settings/pages)
- [Utility Tools](https://github.com/justinlin099/Utility-Tools/settings/pages)

If the checkbox is disabled, leave the custom domain unchanged and wait for GitHub to finish issuing the certificate. Re-saving or removing the domain can restart validation.

The existing PDF site remains:

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `pdf` | `justinlin099.github.io` |

Do not add repository paths to these targets. GitHub selects the correct repository from each repository's Pages custom-domain setting and committed `public/CNAME`.

## Repository and domain map

| Repository | Production URL |
| --- | --- |
| `justinlin099/Privacy-Toolbox` | `https://tools.justinl.in/` |
| `justinlin099/PDF-Tools` | `https://pdf.justinl.in/` |
| `justinlin099/Developer-Tools` | `https://dev.justinl.in/` |
| `justinlin099/Document-Tools` | `https://document.justinl.in/` |
| `justinlin099/Image-Tools` | `https://image.justinl.in/` |
| `justinlin099/Media-Tools` | `https://media.justinl.in/` |
| `justinlin099/Text-Tools` | `https://text.justinl.in/` |
| `justinlin099/Utility-Tools` | `https://utility.justinl.in/` |

## Root-domain ads.txt

The AdSense publisher record is:

```text
google.com, pub-8324276990886065, DIRECT, f08c47fec0942fa0
```

Prefer a direct `200 OK` response from `https://justinl.in/ads.txt`. If the root domain redirects other requests to the PDF site, exclude only the root-domain ads file:

```text
((http.host eq "justinl.in") and (http.request.uri.path ne "/ads.txt"))
or
(http.host eq "www.justinl.in")
```

This keeps all `www` traffic on the existing redirect while allowing Cloudflare Pages to serve the root-domain ads file.

## Verification

After DNS propagation, verify each hostname:

```powershell
Resolve-DnsName tools.justinl.in
Resolve-DnsName dev.justinl.in
Resolve-DnsName document.justinl.in
Resolve-DnsName image.justinl.in
Resolve-DnsName media.justinl.in
Resolve-DnsName text.justinl.in
Resolve-DnsName utility.justinl.in
```

Each result must ultimately resolve through `justinlin099.github.io`. Then verify the public responses:

```powershell
curl.exe -I https://tools.justinl.in/
curl.exe -I https://dev.justinl.in/
curl.exe -I https://document.justinl.in/
curl.exe -I https://image.justinl.in/
curl.exe -I https://media.justinl.in/
curl.exe -I https://text.justinl.in/
curl.exe -I https://utility.justinl.in/
curl.exe -I https://justinl.in/ads.txt
curl.exe https://justinl.in/ads.txt
```

The sites and ads file must return `200`. The ads response body must contain exactly the publisher record above and use `text/plain`.

Finally, inspect each site in a browser:

- Home page renders without a reload loop or console error.
- A representative tool processes a sample entirely in the browser.
- Traditional Chinese and English routes have the correct canonical and hreflang links.
- Privacy and terms pages are `noindex,follow`, absent from the sitemap, and contain no advertising runtime.
- The manifest and service worker are reachable; the service worker does not register on localhost.
