# cvnt

Lightweight [JSON Resume](https://jsonresume.org/) CLI and library with **single-page PDF export by default**.

- **Single-page PDF by default:** Automatically measures content height and exports any theme onto a single continuous page.
- **Any theme:** Supports both ESM and CommonJS `jsonresume-theme-*` packages.
- **CLI & Node.js API:** Use from the terminal or import `render`, `pdf`, `init`, and `validate` programmatically.
- **TypeScript & JSONC:** Ships with full TypeScript types and strips comments from `resume.json`.

## Installation

```shell
npm install @deadrat/cvnt jsonresume-theme-even # or any jsonresume-theme-*
```

## Quick Start

```shell
cvnt init
cvnt export -t jsonresume-theme-even
```

## Commands

### `export`

Export resume to PDF (single-page by default).

```shell
cvnt export [filename] [options]
```

Options:

- `-o, --output`: Output filename (default: `<filename>.pdf`)
- `-t, --theme`: Theme to use (or set `meta.theme` in your resume)
- `-s, --single-page`: Render exact-height single-page PDF (default)
- `-m, --multi-page`: Render standard paginated PDF
- `-w, --width`: Target page width (default: `242mm`)
- `--height`: Target page height (requires `--multi-page`)
- `-f, --format`: Paper format, e.g., `A4`, `Letter` (requires `--multi-page`)
- `--puppeteer-arg`: Extra Puppeteer launch argument
- `--stdin`: Read resume from standard input
- `-h, --help`: Displays this message

### `render` (default)

Render resume to HTML.

```shell
cvnt render [filename] [options]
```

Options:

- `-o, --output`: Output filename (default: `<filename>.html`)
- `-t, --theme`: Theme to use
- `--stdin`: Read resume from standard input
- `--about`: Show what `cvnt` stands for
- `-h, --help`: Displays this message

### `init` (alias `create`)

Create a sample `resume.json`.

```shell
cvnt init [filename]
```

### `validate`

Validate a resume against the JSON Resume schema.

```shell
cvnt validate [filename] [--stdin]
```

## Resume `meta` Options

You can configure defaults directly in your `resume.json`:

```json
{
  "meta": {
    "theme": "jsonresume-theme-even",
    "singlePage": true,
    "pdfRenderOptions": {
      "width": "210mm"
    }
  }
}
```

CLI flags always take precedence over `meta` fields. See [examples](examples) for more usage patterns.

---

<!-- cvnt:start -->

**cvnt** stands for _Compiles Variously, Nobody Tells_
<!-- cvnt:end -->

Any resemblance to other words is a coincidence of the alphabet.
