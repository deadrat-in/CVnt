import { styleText } from 'node:util'
import type { PuppeteerNode } from 'puppeteer'
import type { PDFRenderOptions, Resume, Theme } from './types.js'

export type PdfOptions = {
  moduleName?: string
  args?: string[]
  singlePage?: boolean
  multiPage?: boolean
  width?: string
  height?: string
  format?: PDFRenderOptions['format']
}

export const parseDimensionToPx = (
  dim: string | number | undefined,
  defaultPx = 915,
): number => {
  if (dim === undefined || dim === null || dim === '') return defaultPx
  const match = String(dim)
    .trim()
    .match(/^([0-9.]+)\s*(mm|cm|in|px|pt)?$/i)
  if (!match) return defaultPx
  const val = parseFloat(match[1]!)
  const unit = (match[2] || 'px').toLowerCase()
  switch (unit) {
    case 'mm':
      return Math.round((val * 96) / 25.4)
    case 'cm':
      return Math.round((val * 96) / 2.54)
    case 'in':
      return Math.round(val * 96)
    case 'pt':
      return Math.round((val * 96) / 72)
    default:
      return Math.round(val)
  }
}

export const getPdfPageCount = (buffer: Uint8Array | Buffer): number => {
  const text = Buffer.from(buffer).toString('latin1')
  const pageObjs = text.match(/\/Type\s*\/Page(?![s\w])/g)
  return pageObjs ? pageObjs.length : 1
}

export const pdf = async (
  html: string,
  resume: Resume,
  themeModule: Theme,
  {
    moduleName = 'puppeteer',
    args = [],
    singlePage,
    multiPage,
    width,
    height,
    format,
  }: PdfOptions = {},
) => {
  let puppeteer: PuppeteerNode

  try {
    puppeteer = await import(moduleName)
  } catch {
    throw new Error(
      `Could not import ${styleText('yellow', moduleName)} package. Is it installed?`,
    )
  }

  let isSinglePage = true
  if (multiPage) {
    isSinglePage = false
  } else if (singlePage !== undefined) {
    isSinglePage = Boolean(singlePage)
  } else if (resume.meta?.singlePage !== undefined) {
    isSinglePage = Boolean(resume.meta.singlePage)
  } else if (resume.meta?.multiPage) {
    isSinglePage = false
  }

  const browser = await puppeteer.launch({ args })

  try {
    const page = await browser.newPage()

    const pdfOptions: PDFRenderOptions = {
      printBackground: true,
      ...themeModule.pdfRenderOptions,
      ...resume.meta?.pdfRenderOptions,
    }

    if (format) pdfOptions.format = format
    if (width) pdfOptions.width = width
    if (height) pdfOptions.height = height

    if (isSinglePage) {
      const targetWidth = width || pdfOptions.width || '242mm'
      const widthPx = parseDimensionToPx(targetWidth, 915)

      await page.setViewport({
        width: widthPx,
        height: 1200,
        deviceScaleFactor: 1,
      })
      // Puppeteer 25 dropped `networkidle0` from `setContent`, so wait for the
      // `load` event (the default) plus web fonts, which `load` does not cover.
      await page.setContent(html)
      await page.evaluate(() => document.fonts.ready)
      await page.emulateMediaType('print')

      await page.addStyleTag({
        content:
          '* { break-inside: auto !important; page-break-inside: auto !important; }',
      })

      const contentHeight = await page.evaluate(() => {
        const body = document.body
        const html = document.documentElement
        return Math.max(
          body.scrollHeight,
          body.offsetHeight,
          html.clientHeight,
          html.scrollHeight,
          html.offsetHeight,
        )
      })

      pdfOptions.width = targetWidth
      pdfOptions.margin ??= {
        top: '12mm',
        right: '12mm',
        bottom: '12mm',
        left: '12mm',
      }
      delete pdfOptions.format

      let heightPx = contentHeight + 240
      let attempts = 0
      let pdfBuffer: Uint8Array

      do {
        pdfBuffer = await page.pdf({
          ...pdfOptions,
          height: `${heightPx}px`,
        })
        if (getPdfPageCount(pdfBuffer) === 1) {
          break
        }
        heightPx += 40
        attempts++
      } while (attempts < 10)

      return pdfBuffer
    }

    await page.setContent(html)
    await page.evaluate(() => document.fonts.ready)
    return await page.pdf(pdfOptions)
  } finally {
    await browser.close()
  }
}
