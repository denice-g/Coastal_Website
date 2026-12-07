import { useEffect, useState } from 'react'

// Tiny History-API router (no extra dependency).
function scrollAfterRender(hash) {
  setTimeout(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, 30)
}

export function navigate(to) {
  const url = new URL(to, window.location.origin)
  if (url.pathname !== window.location.pathname) {
    window.history.pushState({}, '', url.pathname + url.search + url.hash)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  scrollAfterRender(url.hash)
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path
}

// Drop-in <a>. Same-site links navigate without a reload; if the #section exists on the
// current page it just scrolls there.
export function Link({ href, onClick, children, ...rest }) {
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const url = new URL(href, window.location.origin)
    if (url.origin !== window.location.origin) return
    e.preventDefault()
    const target = url.hash && document.getElementById(url.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'smooth' })
    else navigate(href)
  }
  return <a href={href} onClick={handle} {...rest}>{children}</a>
}