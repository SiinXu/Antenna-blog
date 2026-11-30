// eslint-disable-next-line @next/next/no-document-import-in-page
import BLOG from '@/blog.config'
import Document, { Head, Html, Main, NextScript } from 'next/document'

function googleFontSubsetUrl() {
  const full = Array.isArray(BLOG.FONT_URL) ? BLOG.FONT_URL[0] : BLOG.FONT_URL
  const text = BLOG.FONT_SUBSET_TEXT
  if (!full || !text) {
    return null
  }
  const sep = full.includes('?') ? '&' : '?'
  return `${full}${sep}text=${encodeURIComponent(text)}`
}

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx)
    return { ...initialProps }
  }

  render() {
    const subsetUrl = googleFontSubsetUrl()
    return (
      <Html lang={BLOG.LANG}>
        <Head>
          {subsetUrl && (
            <>
              <link rel='preconnect' href='https://fonts.googleapis.com' />
              <link
                rel='preconnect'
                href='https://fonts.gstatic.com'
                crossOrigin='anonymous'
              />
              <link
                id='font-subset-noto'
                rel='stylesheet'
                href={subsetUrl}
                media='print'
              />
              <script
                dangerouslySetInnerHTML={{
                  __html:
                    "(function(){var l=document.getElementById('font-subset-noto');if(!l)return;var r=function(){l.media='all'};l.addEventListener('load',r);if(l.sheet)r();})();"
                }}
              />
              <noscript>
                <link rel='stylesheet' href={subsetUrl} />
              </noscript>
            </>
          )}
          {/* 预加载字体 */}
          {BLOG.FONT_AWESOME && (
            <>
              <link
                rel='preload'
                href={BLOG.FONT_AWESOME}
                as='style'
                crossOrigin='anonymous'
              />
              <link
                rel='stylesheet'
                href={BLOG.FONT_AWESOME}
                crossOrigin='anonymous'
                referrerPolicy='no-referrer'
              />
            </>
          )}
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
