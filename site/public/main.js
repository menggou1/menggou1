const toggle = document.querySelector('#theme')
const system = window.matchMedia('(prefers-color-scheme: dark)')
let choice
try {
  choice = localStorage.getItem('lexible-theme')
} catch { /* Storage is optional. */ }

function applyTheme() {
  const dark = choice ? choice === 'dark' : system.matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  toggle.setAttribute('aria-pressed', String(dark))
  toggle.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon')
}

toggle.addEventListener('click', () => {
  choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme()
  try {
    localStorage.setItem('lexible-theme', choice)
  } catch { /* The switch still works for this visit. */ }
})
system.addEventListener('change', applyTheme)
applyTheme()
toggle.hidden = false

function updateNav() {
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('hashchange', updateNav)
updateNav()
