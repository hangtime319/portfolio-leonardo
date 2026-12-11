import { useEffect, useState } from 'react'
import { navLinks } from '../data/site'
import { Button, Container, Icon } from './ui'

export default function Header() {
  const [open, setOpen] = useState(false)

  // Fecha o menu com ESC e quando a tela passa a ser de desktop.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setOpen(false)

    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onChange)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header>
      <Container className="py-4">
        <div className="flex items-center justify-between gap-8">
          <a
            href="#topo"
            className="inline-flex min-h-11 items-center font-mono text-base font-medium"
          >
            <span className="text-muted">&lt;</span>leonardo
            <span className="text-accent">&nbsp;/&gt;</span>
          </a>

          {/* Desktop: links à vista */}
          <nav aria-label="Seções da página" className="hidden gap-x-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center px-3 text-[15px] text-muted transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contato"
              className="inline-flex min-h-11 items-center px-3 text-[15px] font-medium text-ink transition-colors hover:text-white"
            >
              Contato
            </a>
          </nav>

          {/* Celular: botão hambúrguer */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-[10px] border border-line-strong text-ink transition-colors hover:bg-surface md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} size={22} strokeWidth={2} />
          </button>
        </div>

        {open && (
          <nav
            id="menu-movel"
            aria-label="Menu principal"
            className="mt-1 flex flex-col border-t border-line-soft pt-1 pb-3 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex min-h-13 items-center border-b border-line-soft text-[17px] text-ink"
              >
                {link.label}
              </a>
            ))}
            <Button
              href="#contato"
              onClick={close}
              size="lg"
              className="mt-4 justify-center"
            >
              Pedir orçamento
            </Button>
          </nav>
        )}
      </Container>
    </header>
  )
}
