# Folio

👔 Lightweight [JSON Resume](https://jsonresume.org/) CLI and library with **single-page PDF export as the default**, based on [`rbardini/resumed`](https://github.com/rbardini/resumed).

- 📄 Single-page exact-height PDF export by default (works with any theme)
- 📦 Pure ESM package with ESM & CommonJS theme support
- 🧩 CLI and Node.js API
- 🤖 TypeScript typings
- ⏱️ Async render support
- 🧪 Full test coverage

## Installation

```shell
npm install folio jsonresume-theme-even # or your theme of choice
```

## Usage

```console
$ folio --help

  Usage
    $ folio <command> [options]

  Available Commands
    render      Render resume
    export      Export resume to PDF
    init        Create sample resume
    validate    Validate resume

  For more info, run any command with the `--help` flag
    $ folio render --help
    $ folio export --help

  Options
    -v, --version    Displays current version
    -h, --help       Displays this message
```

See [examples](examples).

## Commands

### `render` (default)

Render resume.

**Usage:** `folio render [filename] [options]`

**Options:**

- `-o`, `--output`: Output filename
- `-t`, `--theme`: Theme to use
- `--stdin`: Read resume from standard input
- `-h`, `--help`: Display help message

### `export`

Export resume to PDF (single-page by default).

**Usage:** `folio export [filename] [options]`

**Options:**

- `-o, --output`: Output filename
- `-t, --theme`: Theme to use
- `-s, --single-page`: Render exact-height single-page PDF (default)
- `-m, --multi-page`: Render standard multi-page PDF
- `-w, --width`: Target page width (default: `242mm`)
- `--height`: Target page height (requires `--multi-page`)
- `-f, --format`: Paper format, e.g., `A4`, `Letter` (requires `--multi-page`)
- `--puppeteer-arg`: Puppeteer launch argument
- `--stdin`: Read resume from standard input
- `-h, --help`: Displays help message

### `init`

Create sample resume.

**Usage:** `folio init [filename] [options]`

**Aliases:** `create`

**Options:**

- `-h`, `--help`: Display help message

### `validate`

Validate resume.

**Usage:** `folio validate [filename] [options]`

**Options:**

- `--stdin`: Read resume from standard input
- `-h`, `--help`: Display help message

## Motivation

[resume-cli](https://github.com/jsonresume/resume-cli) is the original command line tool for [JSON Resume](https://jsonresume.org/), the open source initiative to create a JSON-based standard for resumes. It has served the community well for years, but its broad scope and aging codebase has become increasingly harder to maintain.

Resumed is a _complete reimplementation_ of resume-cli, using more modern technologies while dropping certain features, to remain small and focused.

### Theme resolution

Resumed does not install any themes. You must [pick and install one](https://www.npmjs.com/search?q=jsonresume-theme) yourself, and specify your choice via the `--theme` option or the `.meta.theme` field of your resume.

In contrast, resume-cli comes with a default theme, and only supports the `--theme` option. This is fine for most users, but it ties the default theme package release cycle to that of the CLI, and may be a little more verbose.

### Interface

While both tools can be used from the command line, Resumed also provides a fully-tested, strongly-typed Node.js API to create, validate and render resumes programatically.

### Other features

Resumed makes some compromises in terms of features, such as no local previews or YAML format support. If you miss any of these, you can combine Resumed with other tools or continue using [resume-cli](https://github.com/jsonresume/resume-cli) (archived).
