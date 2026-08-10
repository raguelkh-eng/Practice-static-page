export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-100 bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-display text-white">
            CC
          </span>
          <span className="text-sm font-semibold text-slate-900">Can Craze</span>
        </a>

        <p className="text-xs text-slate-400">© 2025 Can Craze™. All Rights Reserved.</p>

        <div id="about" className="flex gap-6 text-xs font-medium text-slate-500">
          <a href="#about" className="transition hover:text-red-600">
            About
          </a>
          <a href="#contact" className="transition hover:text-red-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
