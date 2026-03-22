import { useState, useRef, useEffect } from 'react'
import type { Lang } from '../i18n/translations'
import { langLabels } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'

export function LanguageSelector() {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const langs: Lang[] = ['es', 'en', 'pt']

  return (
    <div className="lang-selector" ref={ref}>
      <button
        className="lang-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        {langLabels[lang]} <span className="lang-icon">{open ? '▼' : '✓'}</span>
      </button>
      {open && (
        <ul className="lang-dropdown" role="listbox">
          {langs.map((l) => (
            <li key={l} role="option">
              <button
                className={`lang-option ${l === lang ? 'active' : ''}`}
                onClick={() => {
                  setLang(l)
                  setOpen(false)
                }}
              >
                {langLabels[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
