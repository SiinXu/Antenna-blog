// import '@/styles/animate.css' // @see https://animate.style/
import '@/styles/globals.css'
import '@/styles/utility-patterns.css'

// core styles shared by all of react-notion-x (required)
import '@/styles/notion.css' //  重写部分notion样式
import 'react-notion-x/src/styles.css' // 原版的react-notion-x

import useAdjustStyle from '@/hooks/useAdjustStyle'
import { GlobalContextProvider } from '@/lib/global'
import { getBaseLayoutByTheme } from '@/themes/theme'
import { useRouter } from 'next/router'
import { useCallback, useMemo } from 'react'
import { getQueryParam } from '../lib/utils'

import BLOG from '@/blog.config'
import DeferredFonts from '@/components/DeferredFonts'
import { GlobalStyle } from '@/components/GlobalStyle'
import SEO from '@/components/SEO'
import dynamic from 'next/dynamic'

// Plugin boot (Coze, comments counters, analytics wrappers, AOS, …) is not
// needed to paint the first view. Load it after the main bundle.
const ExternalPlugins = dynamic(() => import('@/components/ExternalPlugins'), {
  ssr: false
})

// Clerk + its localization pack are large; only load them when configured.
const enableClerk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
const ClerkProvider = enableClerk
  ? dynamic(() =>
      Promise.all([
        import('@clerk/nextjs'),
        import('@clerk/localizations')
      ]).then(([{ ClerkProvider: Provider }, { zhCN }]) => {
        const ClerkWithLocale = ({ children }) => (
          <Provider localization={zhCN}>{children}</Provider>
        )
        return ClerkWithLocale
      })
    )
  : ({ children }) => children

/**
 * App挂载DOM 入口文件
 * @param {*} param0
 * @returns
 */
const MyApp = ({ Component, pageProps }) => {
  // 一些可能出现 bug 的样式，可以统一放入该钩子进行调整
  useAdjustStyle()

  const route = useRouter()
  const theme = useMemo(() => {
    return (
      getQueryParam(route.asPath, 'theme') ||
      pageProps?.NOTION_CONFIG?.THEME ||
      BLOG.THEME
    )
  }, [route])

  // 整体布局
  const GLayout = useCallback(
    props => {
      const Layout = getBaseLayoutByTheme(theme)
      return <Layout {...props} />
    },
    [theme]
  )

  const content = (
    <GlobalContextProvider {...pageProps}>
      <GLayout {...pageProps}>
        <SEO {...pageProps} />
        <Component {...pageProps} />
      </GLayout>
      <GlobalStyle />
      <DeferredFonts />
      <ExternalPlugins {...pageProps} />
    </GlobalContextProvider>
  )
  return <ClerkProvider>{content}</ClerkProvider>
}

export default MyApp
