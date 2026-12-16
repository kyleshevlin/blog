/*
 * This script renders `src/content/resume.mdx` to a PDF at
 * `src/assets/kyle-shevlin-resume.pdf`, which the resume page links to for
 * download. Run it whenever the resume changes and commit the PDF.
 *
 * The PDF lives in `src/assets` rather than `public` so the resume page can
 * import it and Vite emits it with a content-hashed filename, busting caches
 * whenever the resume changes.
 *
 * It prints with a local Chrome/Chromium install via headless
 * `--print-to-pdf`, so no browser dependency is needed in the project. Set
 * `CHROME_PATH` if Chrome isn't at the default macOS location.
 */

import { execFileSync } from 'child_process'
import fs from 'fs'
import MarkdownIt from 'markdown-it'
import os from 'os'
import path from 'path'
import { pathToFileURL } from 'url'

const CHROME_PATH_DEFAULT =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const CHROME_PATH = process.env.CHROME_PATH ?? CHROME_PATH_DEFAULT
const COLOR_ACCENT = 'hsl(200 73% 44%)'
const CONTACT_LINKS = [
  { href: 'mailto:kyle.a.shevlin@gmail.com', text: 'kyle.a.shevlin@gmail.com' },
  { href: 'https://kyleshevlin.com', text: 'kyleshevlin.com' },
  { href: 'https://github.com/kyleshevlin', text: 'github.com/kyleshevlin' },
  {
    href: 'https://www.linkedin.com/in/kyleshevlin',
    text: 'linkedin.com/in/kyleshevlin',
  },
]
const FONTS_PATH = path.resolve('./public/fonts')
// A job runs from its "**Company** - Title" paragraph through its
// "**Skills**:" paragraph
const JOB_PATTERN =
  /<p><strong>[^<]+<\/strong> - [\s\S]*?<p><strong>Skills<\/strong>:[\s\S]*?<\/p>/g
const NAME = 'Kyle Shevlin'
const OUTPUT_PATH = path.resolve('./src/assets/kyle-shevlin-resume.pdf')
const RESUME_PATH = path.resolve('./src/content/resume.mdx')

// `typographer` matches the curly quotes the site gets from SmartyPants
const md = new MarkdownIt({ typographer: true })

function fontUrl(fileName) {
  return pathToFileURL(path.join(FONTS_PATH, fileName)).href
}

function toContactLink({ href, text }) {
  return `<a href="${href}">${text}</a>`
}

function wrapJob(jobHtml) {
  return `<div class="job">${jobHtml}</div>`
}

function makeHtml(body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${NAME} - Resume</title>
<style>
  @font-face {
    font-family: 'Catamaran';
    font-weight: normal;
    src: url('${fontUrl('catamaran-regular-webfont.woff2')}') format('woff2');
  }
  @font-face {
    font-family: 'Catamaran';
    font-weight: 700;
    src: url('${fontUrl('catamaran-bold-webfont.woff2')}') format('woff2');
  }
  @font-face {
    font-family: 'Droid Serif';
    font-weight: normal;
    src: url('${fontUrl('DroidSerif-Regular-webfont.woff')}') format('woff');
  }
  @font-face {
    font-family: 'Droid Serif';
    font-weight: bold;
    src: url('${fontUrl('DroidSerif-Bold-webfont.woff')}') format('woff');
  }

  @page {
    margin: 0.6in 0.7in;
    size: letter;
  }

  body {
    color: #222;
    font-family: 'Droid Serif', Georgia, serif;
    font-size: 10pt;
    line-height: 1.45;
    margin: 0;
  }

  header {
    border-bottom: 2px solid ${COLOR_ACCENT};
    padding-bottom: 8pt;
  }

  .name {
    font-family: 'Catamaran', sans-serif;
    font-size: 26pt;
    font-weight: 700;
    line-height: 1;
    margin: 0;
  }

  .contact {
    display: flex;
    flex-wrap: wrap;
    font-family: 'Catamaran', sans-serif;
    font-size: 10pt;
    gap: 4pt 14pt;
    margin-top: 6pt;
  }

  h1,
  h3 {
    font-family: 'Catamaran', sans-serif;
    line-height: 1.1;
  }

  h1 {
    color: ${COLOR_ACCENT};
    font-size: 15pt;
    margin: 12pt 0 4pt;
  }

  h3 {
    break-after: avoid;
    font-size: 13pt;
    margin: 14pt 0 4pt;
  }

  p {
    margin: 4pt 0;
  }

  ul {
    margin: 2pt 0;
    padding-left: 16pt;
  }

  li {
    margin: 1pt 0;
  }

  hr {
    border: none;
    border-top: 1px solid #ccc;
    margin: 10pt 0;
  }

  a {
    color: ${COLOR_ACCENT};
    text-decoration: none;
  }

  code {
    font-size: 9pt;
  }

  /*
   * Markdown has no way to group a job's title, bullets and skills, so the
   * script wraps each job in .job to keep a page break from splitting it
   */
  .job {
    break-inside: avoid;
  }

  li {
    break-inside: avoid;
  }
</style>
</head>
<body>
<header>
  <p class="name">${NAME}</p>
  <div class="contact">${CONTACT_LINKS.map(toContactLink).join('')}</div>
</header>
${body}
</body>
</html>`
}

function buildResumePdf() {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(
      `Chrome not found at "${CHROME_PATH}". Set CHROME_PATH to a Chrome or Chromium executable.`,
    )
  }

  const markdown = fs.readFileSync(RESUME_PATH, 'utf-8')
  const html = makeHtml(md.render(markdown).replace(JOB_PATTERN, wrapJob))
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-pdf-'))
  const htmlPath = path.join(tempDir, 'resume.html')

  try {
    fs.writeFileSync(htmlPath, html)

    execFileSync(
      CHROME_PATH,
      [
        '--headless',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${OUTPUT_PATH}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'ignore' },
    )
  } finally {
    fs.rmSync(tempDir, { force: true, recursive: true })
  }

  console.log(`Resume PDF written to ${path.relative('.', OUTPUT_PATH)}`)
}

buildResumePdf()
