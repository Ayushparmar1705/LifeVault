import { useEffect, useState } from 'react'
import { RegisterForm } from './features/auth/RegisterForm'
import './App.css'

type ThemeMode = 'light' | 'dark'

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

function VaultLogoMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="12" cy="12" r="3.5" />
      <line x1="12" y1="8.5" x2="12" y2="10" />
    </svg>
  )
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="auth-layout">
      <aside className="auth-editorial" aria-label="About LifeVault">
        <div className="editorial-top">
          <div className="editorial-brand">
            <span className="editorial-logo">
              <VaultLogoMark />
            </span>
            <span className="editorial-brand-name">LifeVault</span>
          </div>

          <h2 className="editorial-heading">
            Everything important.
            <br />
            One private place.
          </h2>
          <p className="editorial-copy">
            A calm digital workspace for organizing personal records, essential documents, and
            folders—built for clarity and quick retrieval.
          </p>

          <div className="vault-preview" aria-hidden="true">
            <div className="preview-header">
              <span className="preview-folder">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                Personal records
              </span>
              <span className="preview-pill">Sample preview</span>
            </div>

            <div className="preview-rows">
              <div className="preview-row">
                <div className="preview-file">
                  <span className="file-tag file-tag-pdf">PDF</span>
                  <div className="file-meta">
                    <span className="file-name">Lease_Agreement_2026.pdf</span>
                    <span className="file-sub">Housing · Updated Dec 18</span>
                  </div>
                </div>
                <span className="file-size">1.4 MB</span>
              </div>

              <div className="preview-row">
                <div className="preview-file">
                  <span className="file-tag file-tag-doc">DOC</span>
                  <div className="file-meta">
                    <span className="file-name">Passport_Renewal_Notes.docx</span>
                    <span className="file-sub">Identity · Updated Dec 11</span>
                  </div>
                </div>
                <span className="file-size">240 KB</span>
              </div>

              <div className="preview-row">
                <div className="preview-file">
                  <span className="file-tag file-tag-img">IMG</span>
                  <div className="file-meta">
                    <span className="file-name">Home_Insurance_Card.png</span>
                    <span className="file-sub">Policies · Updated Nov 29</span>
                  </div>
                </div>
                <span className="file-size">860 KB</span>
              </div>
            </div>
          </div>
        </div>

        <ul className="editorial-points">
          <li>
            <span className="point-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <span>Structured folders to keep key records easy to locate.</span>
          </li>
          <li>
            <span className="point-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <span>Designed around fast, clutter-free document retrieval.</span>
          </li>
          <li>
            <span className="point-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <span>Clear account controls with server-verified identity records.</span>
          </li>
        </ul>
      </aside>

      <main className="auth-workspace">
        <div className="workspace-topbar">
          <div className="mobile-brand">
            <span className="brand-mark">
              <VaultLogoMark />
            </span>
            <span className="brand-name">LifeVault</span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        <div className="workspace-content">
          <RegisterForm />
        </div>

        <footer className="workspace-footer">
          <span>LifeVault Identity</span>
          <span className="footer-sep" aria-hidden="true">·</span>
          <span>Personal workspace baseline</span>
        </footer>
      </main>
    </div>
  )
}
