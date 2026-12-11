// Peças pequenas reutilizadas em várias seções.

const iconPaths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  external: 'M7 17 17 7M8 7h9v9',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
}

export function Icon({ name, size = 18, strokeWidth = 2.2, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

export function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-[1120px] px-6 ${className}`}>
      {children}
    </div>
  )
}

// Seção com linha fina no topo, como no design.
export function Section({ id, className = '', children }) {
  return (
    <section id={id} className="border-t border-line-soft">
      <Container className={`py-24 ${className}`}>{children}</Container>
    </section>
  )
}

export function SectionHeader({ label, title, text }) {
  return (
    <div className="mb-12 flex max-w-[680px] flex-col gap-3.5">
      <p className="font-mono text-sm text-accent">{label}</p>
      <h2 className="text-[clamp(1.75rem,3.6vw,2.5rem)] leading-[1.15] font-bold tracking-[-0.025em] text-balance">
        {title}
      </h2>
      {text && <p className="text-pretty text-muted">{text}</p>}
    </div>
  )
}

const buttonBase =
  'inline-flex items-center gap-2.5 rounded-[10px] px-6 text-base transition'

const buttonVariants = {
  main: 'bg-accent font-semibold text-bg hover:brightness-110',
  ghost: 'border border-line-strong font-medium hover:bg-surface',
}

export function Button({ variant = 'main', size = 'md', className = '', children, ...props }) {
  const height = size === 'lg' ? 'min-h-13' : 'min-h-12'
  return (
    <a
      className={`${buttonBase} ${height} ${buttonVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}

export function Tag({ children, compact = false }) {
  return (
    <span
      className={`rounded-md border border-line font-mono text-muted ${
        compact ? 'px-2 py-px text-xs' : 'px-2.5 py-0.5 text-xs'
      }`}
    >
      {children}
    </span>
  )
}

// Espaço para imagem: mostra a imagem se existir, senão um bloco com o nome.
export function ImageSlot({ src, alt = '', label, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} className={`object-cover ${className}`} />
  }
  return (
    <div
      className={`flex items-center justify-center bg-surface-2 px-2 text-center text-sm text-muted ${className}`}
    >
      {label}
    </div>
  )
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`flex flex-col gap-2.5 text-base ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon name="check" size={18} strokeWidth={2.4} className="mt-1 shrink-0 text-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
