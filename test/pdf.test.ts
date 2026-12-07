import * as puppeteer from 'puppeteer'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getPdfPageCount, parseDimensionToPx, pdf } from '../src/pdf.js'
import type { Resume } from '../src/types.js'

const mockPage = {
  setViewport: vi.fn(),
  setContent: vi.fn(),
  evaluate: vi.fn(),
  emulateMediaType: vi.fn(),
  addStyleTag: vi.fn(),
  pdf: vi.fn(),
}

const mockBrowser = {
  newPage: vi.fn().mockResolvedValue(mockPage),
  close: vi.fn(),
}

vi.mock('puppeteer', () => ({
  launch: vi.fn(() => Promise.resolve(mockBrowser)),
}))

beforeEach(() => {
  mockPage.evaluate
    .mockReset()
    .mockResolvedValueOnce(undefined)
    .mockResolvedValueOnce(800)
  mockPage.pdf.mockReset().mockResolvedValue(Buffer.from('/Type /Page '))
})

describe('parseDimensionToPx', () => {
  it('converts mm, cm, in, pt, and px to pixels', () => {
    expect(parseDimensionToPx('242mm')).toBe(915)
    expect(parseDimensionToPx('21cm')).toBe(794)
    expect(parseDimensionToPx('8.5in')).toBe(816)
    expect(parseDimensionToPx('72pt')).toBe(96)
    expect(parseDimensionToPx('600px')).toBe(600)
    expect(parseDimensionToPx('600')).toBe(600)
  })

  it('returns defaultPx when input is empty or invalid', () => {
    expect(parseDimensionToPx(undefined, 915)).toBe(915)
    expect(parseDimensionToPx('', 915)).toBe(915)
    expect(parseDimensionToPx('auto', 915)).toBe(915)
  })
})

describe('getPdfPageCount', () => {
  it('counts /Type /Page objects in PDF buffer', () => {
    expect(getPdfPageCount(Buffer.from('/Type /Pages /Type /Page '))).toBe(1)
    expect(
      getPdfPageCount(Buffer.from('/Type /Page /Type /Page /Type /Pages')),
    ).toBe(2)
    expect(getPdfPageCount(Buffer.from('no page markers'))).toBe(1)
  })
})

describe('pdf', () => {
  it('exports a resume to single-page PDF by default', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = {
      render: vi.fn(({ basics }: Resume) => basics?.name ?? ''),
      pdfRenderOptions: { format: 'A4' as const },
    }

    const result = await pdf('html', resume, theme)
    expect(result).toEqual(Buffer.from('/Type /Page '))
    expect(puppeteer.launch).toHaveBeenCalledWith({ args: [] })
    expect(mockPage.setViewport).toHaveBeenCalledWith({
      width: 825,
      height: 1,
      deviceScaleFactor: 1,
    })
    expect(mockPage.emulateMediaType).toHaveBeenCalledWith('print')
    expect(mockPage.addStyleTag).toHaveBeenCalledWith({
      content: expect.stringContaining('break-before: auto !important'),
    })
    expect(mockPage.pdf).toHaveBeenCalledWith({
      printBackground: true,
      preferCSSPageSize: false,
      width: '242mm',
      margin: { top: '12mm', right: '12mm', bottom: '12mm', left: '12mm' },
      height: '1040px',
    })
    expect(mockBrowser.close).toHaveBeenCalledTimes(1)
  })

  it('increments height when PDF overflows onto multiple pages', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = {
      render: vi.fn(() => 'html'),
    }

    mockPage.pdf
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page '))

    await pdf('html', resume, theme, { width: '210mm' })

    expect(mockPage.setViewport).toHaveBeenCalledWith({
      width: 704,
      height: 1,
      deviceScaleFactor: 1,
    })
    expect(mockPage.pdf).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ width: '210mm', height: '1040px' }),
    )
    expect(mockPage.pdf).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ width: '210mm', height: '1080px' }),
    )
  })

  it('exports a multi-page PDF when multiPage option is true', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = {
      render: vi.fn(() => 'html'),
      pdfRenderOptions: { landscape: false },
    }

    await pdf('html', resume, theme, {
      multiPage: true,
      format: 'A4',
      width: '210mm',
      height: '297mm',
    })

    expect(mockPage.emulateMediaType).not.toHaveBeenCalled()
    expect(mockPage.addStyleTag).not.toHaveBeenCalled()
    expect(mockPage.pdf).toHaveBeenCalledWith({
      printBackground: true,
      landscape: false,
      format: 'A4',
      width: '210mm',
      height: '297mm',
    })
  })

  it('respects meta.singlePage and meta.multiPage with CLI flag precedence', async () => {
    const theme = { render: vi.fn(() => 'html') }

    const multiMetaResume: Resume = { meta: { multiPage: true } }
    await pdf('html', multiMetaResume, theme)
    expect(mockPage.emulateMediaType).not.toHaveBeenCalled()

    const singleMetaFalseResume: Resume = { meta: { singlePage: false } }
    mockPage.evaluate
      .mockReset()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(800)
    await pdf('html', singleMetaFalseResume, theme)
    expect(mockPage.emulateMediaType).not.toHaveBeenCalled()

    // Explicit singlePage: true overrides meta.multiPage
    mockPage.evaluate
      .mockReset()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(800)
    await pdf('html', multiMetaResume, theme, { singlePage: true })
    expect(mockPage.emulateMediaType).toHaveBeenCalledWith('print')
  })

  it('normalizes pt widths to px and throws if single-page fit fails', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = { render: vi.fn(() => 'html') }

    await pdf('html', resume, theme, { width: '432pt' })
    expect(mockPage.pdf).toHaveBeenCalledWith(
      expect.objectContaining({ width: '576px' }),
    )

    mockPage.evaluate
      .mockReset()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(800)
    mockPage.pdf
      .mockReset()
      .mockResolvedValue(Buffer.from('/Type /Page /Type /Page '))

    await expect(pdf('html', resume, theme)).rejects.toThrow(
      'Failed to fit resume onto a single page after 10 attempts',
    )
    expect(mockPage.pdf).toHaveBeenCalledTimes(10)
    expect(mockBrowser.close).toHaveBeenCalled()
  })

  it('preserves explicit pdfRenderOptions margin and width in single-page mode', async () => {
    const resume: Resume = {
      meta: {
        pdfRenderOptions: {
          width: '210mm',
          margin: { top: '5mm', right: '5mm', bottom: '5mm', left: '5mm' },
        },
      },
    }
    const theme = { render: vi.fn(() => 'html') }

    await pdf('html', resume, theme)

    expect(mockPage.pdf).toHaveBeenCalledWith({
      printBackground: true,
      preferCSSPageSize: false,
      width: '210mm',
      margin: { top: '5mm', right: '5mm', bottom: '5mm', left: '5mm' },
      height: '1040px',
    })
  })

  it('overrides preferCSSPageSize and uses exponential backoff for tall @page-margin themes', async () => {
    const resume: Resume = {
      meta: { pdfRenderOptions: { preferCSSPageSize: true } },
    }
    const theme = {
      render: vi.fn(() => '<style>@page { margin: 15mm 16mm; }</style>'),
    }

    mockPage.pdf
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page /Type /Page '))
      .mockResolvedValueOnce(Buffer.from('/Type /Page '))

    const result = await pdf(
      '<style>@page { margin: 15mm 16mm; }</style>',
      resume,
      theme,
      { singlePage: true },
    )

    expect(result).toEqual(Buffer.from('/Type /Page '))
    expect(mockPage.pdf).toHaveBeenCalledTimes(6)
    expect(mockPage.pdf).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ preferCSSPageSize: false, height: '1040px' }),
    )
    expect(mockPage.pdf).toHaveBeenNthCalledWith(
      6,
      expect.objectContaining({ preferCSSPageSize: false, height: '2280px' }),
    )
  })

  it('exports a resume to PDF with custom Puppeteer args', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = {
      render: vi.fn(({ basics }: Resume) => basics?.name ?? ''),
    }
    const args = ['--no-sandbox']

    await expect(pdf('html', resume, theme, { args })).resolves.toEqual(
      Buffer.from('/Type /Page '),
    )
    expect(puppeteer.launch).toHaveBeenCalledWith({ args })
  })

  it('asks if Puppeteer package is installed if importing fails', async () => {
    const resume = require('@jsonresume/schema/sample.resume.json') as Resume
    const theme = {
      render: vi.fn(({ basics }: Resume) => basics?.name ?? ''),
    }

    await expect(() =>
      pdf('html', resume, theme, { moduleName: 'non-puppeteer' }),
    ).rejects.toThrow(
      'Could not import non-puppeteer package. Is it installed?',
    )
  })
})
