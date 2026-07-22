# Privacy File Toolbox ecosystem

Each product is an independent static GitHub Pages project. This keeps JavaScript bundles, WebAssembly runtimes, release schedules, and SEO authority separated by audience while preserving one privacy contract.

| Product | GitHub repository | Production domain |
| --- | --- | --- |
| Toolbox hub | `justinlin099/Privacy-Toolbox` | `tools.justinl.in` |
| PDF Tools | `justinlin099/PDF-Tools` | `pdf.justinl.in` |
| Image Tools | `justinlin099/Image-Tools` | `image.justinl.in` |
| Document Tools | `justinlin099/Document-Tools` | `document.justinl.in` |
| Developer Tools | `justinlin099/Developer-Tools` | `dev.justinl.in` |
| Text Tools | `justinlin099/Text-Tools` | `text.justinl.in` |
| Media Tools | `justinlin099/Media-Tools` | `media.justinl.in` |
| Utility Tools | `justinlin099/Utility-Tools` | `utility.justinl.in` |

## Product contract

- User content is processed in browser memory, a Web Worker, or a user-visible device-local cache.
- Application servers never receive tool input or generated output.
- Every project exports static files and can deploy independently.
- Large WASM and model assets load only on the tool routes that need them.
- Analytics and advertising must never receive tool content, filenames, tokens, passwords, document metadata, or generated payloads.

## SEO release policy

- A route is excluded from the sitemap and marked `noindex` until its processor and output tests are complete.
- A production tool receives unique localized metadata, an instructional article, structured data, canonical URLs, and tested examples.
- Legal pages are public and indexable but never initialize advertising.
- Cross-project links point to the production subdomains rather than coupling build artifacts.

## Roadmap

### Phase 1

- Maintain and extend the existing PDF suite.
- Release Image Compressor and Image Converter.
- Release JSON Formatter and Base64 tools.
- Release QR Code Generator.

### Phase 2

- PDF OCR and organizer improvements.
- Advanced watermarking.
- Browser-side image background removal and upscaling with licensed, self-hosted models.
- Text Tools production release.

### Phase 3

- FFmpeg.wasm video and audio workflows.
- DOCX, PPT, and XLS conversion or preview workflows.
- PDF compare, form, signature, and barcode insertion tools.
- Additional AI tools only after model licensing and mobile memory budgets are documented.
