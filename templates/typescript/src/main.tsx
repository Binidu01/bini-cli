import { createRoot, hydrateRoot } from 'react-dom/client'
import { canonUrl } from 'bini-router/runtime'
import App, {
  resolveRoutes,
  basename,
  rootOptions,
  reportBiniError,
} from 'virtual:bini-app'

const rootElement = document.getElementById('root')

function pathWithoutBase(pathname: string): string {
  const base = basename === '/' ? '' : basename.replace(/\/+$/, '')
  if (!base) return pathname || '/'
  if (pathname === base || pathname === base + '/') return '/'
  if (pathname.startsWith(base + '/')) return pathname.slice(base.length) || '/'
  return pathname || '/'
}

async function start(root: HTMLElement): Promise<void> {
  const tree = <App />

  const renderedFor = root.getAttribute('data-bini-url')

  if (
    renderedFor === null ||
    canonUrl(renderedFor) !== canonUrl(pathWithoutBase(location.pathname))
  ) {
    createRoot(root, rootOptions).render(tree)
    return
  }

  try {
    await resolveRoutes(location.pathname)
  } catch (err) {
    reportBiniError(err, '', 'uncaught')
    createRoot(root, rootOptions).render(tree)
    return
  }

  hydrateRoot(root, tree, rootOptions)
}

if (rootElement) {
  start(rootElement).catch((err: unknown) => reportBiniError(err, '', 'uncaught'))
}