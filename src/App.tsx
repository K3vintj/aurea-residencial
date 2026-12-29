import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"

const paths = {
  search: "M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  heart: "M20.8 5.8a5.1 5.1 0 0 0-7.2 0L12 7.4l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2l1.6 1.6L12 22l7.2-7.4 1.6-1.6a5.1 5.1 0 0 0 0-7.2Z",
  arrow: "M3 12h17m-6-6 6 6-6 6",
  down: "M6 9l6 6 6-6",
  pin: "M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  home: "m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7",
  key: "M13 8a5 5 0 1 1-4.5 7.2L3 21v-4l2-2v-2l3.5-3.4A5 5 0 0 1 13 8Zm3 3h.01",
  money: "M12 2v20m5-15h-7a3 3 0 1 0 0 6h4a3 3 0 1 1 0 6H7",
  bed: "M3 19V7m18 12v-6a2 2 0 0 0-2-2H3m0 6h18M6 11V8h5v3",
  bath: "M3 13h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2Zm3 0V6a2 2 0 0 1 4 0v1M7 19l-1 2m11-2 1 2",
  car: "m4 11 2-5h12l2 5m-16 0h16l1 2v5H3v-5l1-2Zm2 7v2m12-2v2M6 14h2m8 0h2",
  size: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 16l8-8",
  close: "m5 5 14 14M19 5 5 19",
  menu: "M3 7h18M3 12h18M3 17h18",
  building: "M3 21h18M6 21V4h12v17M10 8h4m-4 4h4m-4 4h4",
  compass: "m15 9-2 5-5 2 2-5 5-2Zm6 3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
}
type IconName = keyof typeof paths

function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  )
}

const photo = (name: string) => `${import.meta.env.BASE_URL}aurea/${name}.webp`
const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16"
const primary = "pressable inline-flex min-h-12 items-center justify-center gap-3 bg-olive px-6 py-3 text-sm font-medium text-ivory"
const outline = "pressable inline-flex min-h-12 items-center justify-center gap-3 border border-ink/30 px-6 py-3 text-sm font-medium text-ink"
const textLink = "inline-flex min-h-11 w-fit items-center gap-3 border-b border-current text-sm font-semibold"
const heading = "font-editorial text-[clamp(2.35rem,4.4vw,4.15rem)] leading-[0.96] tracking-[-0.03em] text-balance"

const properties = [
  { id: 1, image: "casa", name: "Casa Ladera", place: "Lomas de Chapultepec", city: "Ciudad de México", type: "Casa", mode: "Comprar", price: 28500000, amenities: [4, 5, 3, 480], status: "En venta", description: "Piedra caliza, jardín de olivo y una sala abierta al patio. La casa se organiza alrededor de la luz de la tarde." },
  { id: 2, image: "apartamento", name: "Penthouse Niebla", place: "Polanco", city: "Ciudad de México", type: "Departamento", mode: "Comprar", price: 18900000, amenities: [3, 3, 2, 265], status: "En venta", description: "Un penthouse abierto a la ciudad, con marcos de ónix, un olivo interior y luz continua a lo largo del día." },
  { id: 3, image: "costa", name: "Villa Horizonte", place: "Corredor Turístico", city: "Los Cabos", type: "Villa", mode: "Comprar", price: 36000000, amenities: [5, 5, 4, 610], status: "En venta", description: "Una villa de un solo nivel entre piedra clara, marcos de ónix y el horizonte del Pacífico." },
  { id: 4, image: "bosque", name: "Refugio del Bosque", place: "Avándaro", city: "Valle de Bravo", type: "Casa", mode: "Rentar", price: 65000, amenities: [3, 3, 2, 195], status: "En renta", description: "Madera oscura, helechos y una sala abierta al pinar. Pensada para estancias largas y silenciosas." },
]
type Property = (typeof properties)[number]
const cities = [
  { city: "Ciudad de México", image: "apartamento", note: "Polanco y Lomas" },
  { city: "Los Cabos", image: "costa", note: "Desierto y mar" },
  { city: "Valle de Bravo", image: "bosque", note: "Bosque y silencio" },
]
const categories = [
  { label: "Casas", value: "Casa", image: "casa", note: "Jardín, patio y escala doméstica" },
  { label: "Departamentos", value: "Departamento", image: "apartamento", note: "Altura, luz y ciudad" },
  { label: "Villas", value: "Villa", image: "costa", note: "Horizonte y vida exterior" },
]
const agents = [
  { name: "Elena Márquez", role: "Dirección y residencias", image: "asesor-1" },
  { name: "Gabriel Torres", role: "Inversión inmobiliaria", image: "asesor-2" },
  { name: "Lucía Ibarra", role: "Rentas y reubicación", image: "asesor-3" },
]
const defaults = { mode: "", city: "", type: "", price: "" }
type Filters = typeof defaults
const formatPrice = (n: number) => `$${new Intl.NumberFormat("es-MX").format(n)} MXN`

function Photo({ image, alt, className = "", eager = false, width = 1280, height = 720 }: { image: string; alt: string; className?: string; eager?: boolean; width?: number; height?: number }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  if (failed) {
    return <div role={alt ? "img" : undefined} aria-label={alt || undefined} className="flex h-full w-full items-center justify-center bg-olive text-ivory"><Icon name="home" size={36} /></div>
  }
  return (
    <>
      {!loaded && <span className="absolute inset-0 bg-olive/15" aria-hidden="true" />}
      <img
        src={photo(image)}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : "low"}
        className={`h-full w-full object-cover ${className}`}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </>
  )
}

function Brand({ tone = "text-ink" }: { tone?: string }) {
  return (
    <a href="#inicio" aria-label="Áurea Residencial, inicio" className={`inline-flex min-h-11 w-fit items-center gap-2.5 transition-colors duration-200 ${tone}`}>
      <svg viewBox="0 0 42 44" width="34" height="36" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true"><path d="M3 36 21 5l18 31H3Zm8 0 10-18 10 18M17 36l4-7 4 7M21 5v13" /></svg>
      <span className="flex flex-col">
        <span className="font-editorial text-[30px] leading-[0.85] tracking-[0.08em]">ÁUREA</span>
        <span className="mt-1 text-[11px] leading-none tracking-[0.18em]">RESIDENCIAL</span>
      </span>
    </a>
  )
}

function FilterField({ label, icon, value, onChange, options }: { label: string; icon: IconName; value: string; onChange: (value: string) => void; options: [string, string][] }) {
  return (
    <label className="relative flex min-w-0 items-center gap-2.5 border-b border-ink/12 py-2 xl:border-r xl:border-b-0 xl:px-5 xl:first:pl-0">
      <span className="text-olive"><Icon name={icon} size={18} /></span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-semibold tracking-[0.04em] text-ink">{label}</span>
        <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-11 w-full cursor-pointer appearance-none bg-transparent pr-5 text-sm text-ink/75">
          {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
        </select>
      </span>
      <span className="pointer-events-none absolute right-1 bottom-4"><Icon name="down" size={15} /></span>
    </label>
  )
}

function Specs({ property }: { property: Property }) {
  const icons = ["bed", "bath", "car", "size"] as const
  const labels = ["habitaciones", "baños", "estacionamientos", "metros cuadrados"]
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/70">
      {icons.map((icon, i) => (
        <li key={icon} className="flex items-center gap-1.5">
          <Icon name={icon} size={16} />
          <span aria-label={`${property.amenities[i]} ${labels[i]}`}>{property.amenities[i]}{i === 3 ? " m²" : ""}</span>
        </li>
      ))}
    </ul>
  )
}

function PropertyCard({ property: p, saved, toggle, open, featured = false }: { property: Property; saved: boolean; toggle: () => void; open: () => void; featured?: boolean }) {
  return (
    <article className={`group min-w-0 ${featured ? "lg:grid lg:grid-cols-12 lg:gap-10" : ""}`}>
      <div className={`relative overflow-hidden bg-olive/10 ${featured ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[520px]" : "aspect-[4/3]"}`}>
        <button type="button" onClick={open} aria-label={`Ver ${p.name}`} className="absolute inset-0 block h-full w-full">
          <Photo image={p.image} alt="" className="photo-zoom" />
        </button>
        <p className="pointer-events-none absolute top-[22px] left-4 z-10 bg-ivory px-3 py-1.5 text-[13px] leading-5 font-medium text-ink">{p.status}</p>
        <button type="button" onClick={toggle} aria-pressed={saved} aria-label={saved ? `Quitar ${p.name} de favoritos` : `Guardar ${p.name} en favoritos`} className="pressable absolute top-4 right-4 z-10 grid size-11 place-items-center bg-ivory text-olive">
          <Icon name="heart" size={18} filled={saved} />
        </button>
      </div>
      <div className={`${featured ? "flex flex-col justify-end py-6 lg:col-span-5 lg:py-2" : "border-b border-ink/12 py-5"}`}>
        <p className="text-sm font-semibold text-olive">{formatPrice(p.price)}{p.mode === "Rentar" ? " / mes" : ""}</p>
        <h3 className="mt-2">
          <button type="button" onClick={open} className="min-h-11 text-left font-editorial text-[clamp(1.85rem,2.4vw,2.6rem)] leading-none">{p.name}</button>
        </h3>
        <p className="mt-2 mb-4 flex items-center gap-1.5 text-sm text-ink/70"><Icon name="pin" size={16} />{p.place}, {p.city}</p>
        <p className="mb-4 text-sm text-ink/70">{p.mode} · {p.type}</p>
        <Specs property={p} />
        <button type="button" onClick={open} className={`${textLink} mt-5`}>Ver detalle <Icon name="arrow" size={16} /></button>
      </div>
    </article>
  )
}

function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current
    const trigger = document.activeElement
    node?.showModal()
    return () => {
      node?.close()
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={(e) => { e.preventDefault(); onClose() }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-32px)] max-w-[720px] overflow-auto bg-ivory p-0 text-ink backdrop:bg-ink/70">
      <div className="p-5 sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="dialog-title" className="font-editorial text-4xl">{title}</h2>
          <button type="button" autoFocus onClick={onClose} aria-label="Cerrar" className="pressable grid size-11 shrink-0 place-items-center hover:bg-ink/8"><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export default function App() {
  const [draft, setDraft] = useState<Filters>(defaults)
  const [filters, setFilters] = useState<Filters>(defaults)
  const [saved, setSaved] = useState<number[]>([])
  const [modal, setModal] = useState<"saved" | Property | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [subject, setSubject] = useState("Información general")
  const [activeCategory, setActiveCategory] = useState(categories[0].value)
  const heroImage = useRef<HTMLDivElement>(null)
  const operation = useRef<HTMLFormElement>(null)
  const isFiltered = Object.values(filters).some(Boolean)
  const solid = scrolled || menu
  const results = properties.filter((p) => (!filters.mode || p.mode === filters.mode) && (!filters.city || p.city === filters.city) && (!filters.type || p.type === filters.type) && (!filters.price || p.price <= Number(filters.price)))
  const preview = categories.find((item) => item.value === activeCategory) ?? categories[0]

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28)
        if (!heroImage.current) return
        const offset = motion.matches ? 0 : Math.min(window.scrollY * 0.12, 80)
        heroImage.current.style.transform = `translate3d(0, ${offset}px, 0)`
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    motion.addEventListener("change", update)
    return () => {
      window.removeEventListener("scroll", update)
      motion.removeEventListener("change", update)
      cancelAnimationFrame(frame)
    }
  }, [])

  const toggle = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView()
  const apply = (value: Filters) => { setDraft(value); setFilters(value); setMenu(false); jump("propiedades") }
  const contact = (value: string) => { setSubject(value); setModal(null); requestAnimationFrame(() => { jump("contacto"); document.getElementById("contacto-titulo")?.focus({ preventScroll: true }) }) }
  const submitContact = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = `${data.get("mensaje")}\n\n${data.get("nombre")}\n${data.get("correo")}`
    window.location.href = `mailto:hola@aurearesidencial.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
  }
  const nav = [
    { label: "Inicio", id: "inicio" },
    { label: "Comprar", id: "propiedades", mode: "Comprar" },
    { label: "Rentar", id: "propiedades", mode: "Rentar" },
    { label: "Propiedades", id: "propiedades" },
    { label: "Nosotros", id: "nosotros" },
    { label: "Contacto", id: "contacto" },
  ]

  return (
    <>
      <a href="#contenido" className="fixed top-2 left-2 z-[70] -translate-y-24 bg-ivory p-3 focus:translate-y-0">Saltar al contenido</a>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${solid ? "border-ink/10 bg-ivory text-ink" : "border-transparent text-ivory"}`}>
        <div className={`${wrap} flex h-[72px] items-center justify-between gap-3 lg:h-[84px]`}>
          <Brand tone={solid ? "text-ink" : "text-ivory lg:text-ink"} />
          <nav aria-label="Navegación principal" className="ml-auto hidden items-center gap-5 lg:flex xl:mr-4 xl:gap-8">
            {nav.map(({ label, id, mode }) => (
              <a
                key={label}
                href={`#${id}`}
                onClick={mode || label === "Propiedades" ? (e) => { e.preventDefault(); apply({ ...defaults, mode: mode || "" }) } : undefined}
                className="nav-link flex min-h-11 items-center text-sm font-medium"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center">
            <button type="button" aria-label="Ir al buscador" onClick={() => { setMenu(false); jump("buscador"); operation.current?.querySelector("select")?.focus({ preventScroll: true }) }} className={`pressable grid size-11 place-items-center ${solid ? "hover:text-olive" : "hover:text-amber"}`}><Icon name="search" size={20} /></button>
            <button type="button" aria-label={`Favoritos (${saved.length})`} onClick={() => setModal("saved")} className={`pressable relative grid size-11 place-items-center ${solid ? "hover:text-olive" : "hover:text-amber"}`}>
              <Icon name="heart" size={19} />
              {saved.length > 0 && <span className="absolute top-1 right-1 min-w-4 bg-amber px-1 text-center text-[11px] font-semibold tabular-nums text-ink">{saved.length}</span>}
            </button>
            <button type="button" aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-controls="menu-movil" aria-expanded={menu} onClick={() => setMenu(!menu)} onKeyDown={(e) => { if (e.key === "Escape") setMenu(false) }} className="pressable grid size-11 place-items-center lg:hidden"><Icon name={menu ? "close" : "menu"} /></button>
          </div>
        </div>
        {menu && (
          <nav id="menu-movil" aria-label="Navegación móvil" onKeyDown={(e) => { if (e.key === "Escape") { setMenu(false); document.querySelector<HTMLButtonElement>('[aria-controls="menu-movil"]')?.focus() } }} className={`${wrap} grid grid-cols-2 gap-2 border-t border-ink/10 bg-ivory py-4 lg:hidden`}>
            {nav.map(({ label, id, mode }) => (
              <a key={label} href={`#${id}`} className="flex min-h-11 items-center font-medium" onClick={(e) => { if (mode || label === "Propiedades") { e.preventDefault(); apply({ ...defaults, mode: mode || "" }) } else setMenu(false) }}>{label}</a>
            ))}
          </nav>
        )}
      </header>

      <main id="contenido">
        <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ivory lg:h-[calc(100svh-5.5rem)] lg:min-h-[620px]">
          <div className="hero-media relative h-[52svh] min-h-[300px] overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto">
            <div ref={heroImage} className="absolute inset-0 will-change-transform">
              <div className="hero-kenburns absolute inset-0">
                <Photo image="hero" alt="Sala de doble altura con sofá verde oliva, lámparas de latón y ventanales al jardín" eager width={1536} height={1024} className="object-[100%_50%] lg:object-[39.5%_50%]" />
              </div>
            </div>
            <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-x-0 top-0 h-36 lg:left-[39.5%] lg:h-48" />
          </div>
          <div className={`${wrap} relative flex flex-col justify-end py-10 lg:h-full lg:pt-28 lg:pb-16`}>
            <div className="hero-enter max-w-[34rem] lg:max-w-[calc(39.5vw-4.5rem)] xl:max-w-[min(28rem,calc(39.5vw-6.5rem))]">
              <h1 id="hero-title" className="font-editorial text-[clamp(2.7rem,8vw,5.2rem)] leading-[0.94] tracking-[-0.03em] text-ink lg:text-[clamp(3rem,5.6vw,5.5rem)]">
                Espacios que
                <br />
                transforman
                <br />
                tu manera
                <br />
                de vivir.
              </h1>
              <p className="mt-6 max-w-[28rem] text-base leading-relaxed text-pretty text-ink/80">Residencias en Ciudad de México, Los Cabos y Valle de Bravo, elegidas por su arquitectura y su luz.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#propiedades" className={primary}>Explorar propiedades <Icon name="arrow" size={17} /></a>
                <a href="#contacto" className={outline}>Hablar con un asesor</a>
              </div>
            </div>
          </div>
        </section>

        <div className="relative z-10 border-y border-ink/12 bg-ivory lg:border-t-0">
          <form id="buscador" ref={operation} aria-label="Buscador inmobiliario" onSubmit={(e) => { e.preventDefault(); apply(draft) }} className={`${wrap} grid grid-cols-1 gap-x-6 py-4 sm:grid-cols-2 xl:h-[5.5rem] xl:grid-cols-[1fr_1.2fr_1.15fr_1.15fr_auto] xl:items-center xl:gap-x-0 xl:py-0`}>
            <FilterField label="Operación" icon="key" value={draft.mode} onChange={(mode) => setDraft({ ...draft, mode, price: "" })} options={[["", "Comprar o rentar"], ["Comprar", "Comprar"], ["Rentar", "Rentar"]]} />
            <FilterField label="Ubicación" icon="pin" value={draft.city} onChange={(city) => setDraft({ ...draft, city })} options={[["", "Todas las ubicaciones"], ...cities.map(({ city }): [string, string] => [city, city])]} />
            <FilterField label="Tipo de propiedad" icon="home" value={draft.type} onChange={(type) => setDraft({ ...draft, type })} options={[["", "Todos los tipos"], ...categories.map(({ value }): [string, string] => [value, value])]} />
            <FilterField label="Rango de precio" icon="money" value={draft.price} onChange={(price) => setDraft({ ...draft, price })} options={[["", "Cualquier precio"], ...(draft.mode === "Rentar" ? [50000, 75000, 100000] : [15000000, 20000000, 30000000, 40000000]).map((price): [string, string] => [String(price), `Hasta ${formatPrice(price)}`])]} />
            <button className={`${primary} mt-4 min-h-14 sm:col-span-2 xl:col-span-1 xl:mt-0 xl:ml-6`} type="submit"><Icon name="search" size={18} />Buscar</button>
          </form>
        </div>

        <section id="propiedades" className={`${wrap} py-16 lg:pt-24 lg:pb-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className={heading}>{isFiltered ? "Resultados de búsqueda" : "Propiedades destacadas"}</h2>
            {isFiltered ? <button type="button" onClick={() => apply(defaults)} className={textLink}>Limpiar filtros <Icon name="close" size={16} /></button> : <a href="#categorias" className={textLink}>Ver por tipo <Icon name="arrow" size={16} /></a>}
          </div>
          {isFiltered && <p role="status" className="mb-6 text-sm text-ink/70">{results.length} {results.length === 1 ? "propiedad encontrada" : "propiedades encontradas"}</p>}
          {results.length ? (
            isFiltered ? (
              <div className="grid gap-10 md:grid-cols-2">{results.map((p) => <PropertyCard key={p.id} property={p} saved={saved.includes(p.id)} toggle={() => toggle(p.id)} open={() => setModal(p)} />)}</div>
            ) : (
              <div className="grid gap-14">
                <PropertyCard property={results[0]} saved={saved.includes(results[0].id)} toggle={() => toggle(results[0].id)} open={() => setModal(results[0])} featured />
                <div className="grid gap-10 md:grid-cols-3">{results.slice(1).map((p) => <PropertyCard key={p.id} property={p} saved={saved.includes(p.id)} toggle={() => toggle(p.id)} open={() => setModal(p)} />)}</div>
              </div>
            )
          ) : (
            <div className="border-y border-ink/12 py-10 text-ink/70">No encontramos inmuebles con estos criterios. Prueba con otro rango de precio o ubicación.</div>
          )}
        </section>

        <section id="categorias" className="bg-white py-16 lg:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-end`}>
            <div className="lg:col-span-5">
              <h2 className={heading}>Encuentra tu tipo de espacio</h2>
              <div className="mt-10 grid">
                {categories.map((item) => {
                  const total = properties.filter((p) => p.type === item.value).length
                  const selected = activeCategory === item.value
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onMouseEnter={() => setActiveCategory(item.value)}
                      onFocus={() => setActiveCategory(item.value)}
                      onClick={() => apply({ ...defaults, type: item.value })}
                      className={`flex min-h-20 items-center justify-between gap-4 border-b py-5 text-left transition-colors duration-200 ${selected ? "border-amber text-olive" : "border-ink/12 text-ink"}`}
                    >
                      <span>
                        <span className="block font-editorial text-[clamp(1.8rem,3vw,2.6rem)] leading-none">{item.label}</span>
                        <span className="mt-2 block text-sm text-ink/70">{item.note} · {total} {total === 1 ? "propiedad" : "propiedades"}</span>
                      </span>
                      <Icon name="arrow" />
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-olive/10 lg:col-span-7 lg:aspect-[5/4]">
              <Photo image={preview.image} alt={preview.label} className="object-center" />
            </div>
          </div>
        </section>

        <section id="ubicaciones" className={`${wrap} py-16 lg:py-28`}>
          <h2 className={`${heading} mb-10`}>Explora por ubicación</h2>
          <div className="grid gap-3 lg:h-[620px] lg:grid-cols-12 lg:grid-rows-2 lg:gap-4">
            {cities.map((item, index) => (
              <button
                key={item.city}
                type="button"
                onClick={() => apply({ ...defaults, city: item.city })}
                className={`group relative aspect-[4/3] overflow-hidden bg-olive/10 text-left sm:aspect-[16/9] lg:aspect-auto ${index === 0 ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}`}
              >
                <Photo image={item.image} alt={item.city} className="photo-zoom absolute inset-0" />
                <span aria-hidden="true" className="caption-scrim pointer-events-none absolute inset-x-0 bottom-0 h-3/5" />
                <span className="absolute inset-x-0 bottom-0 p-5 text-ivory lg:p-7">
                  <span className={`block font-editorial leading-none ${index === 0 ? "text-[clamp(2rem,3.4vw,3.1rem)]" : "text-[clamp(2rem,2.6vw,2.4rem)]"}`}>{item.city}</span>
                  <span className="mt-2 block text-sm">{item.note}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="servicios" className="bg-olive py-16 text-ivory lg:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <h2 className={heading}>Asesoría inmobiliaria a tu medida</h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-ivory/85">Acompañamos la compra, la renta y la venta con criterio local y una lectura clara de cada propiedad.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {([
                { icon: "key", title: "Compra y renta", text: "Una selección acorde a tu forma de vivir." },
                { icon: "building", title: "Venta de propiedades", text: "Valoración, presentación y estrategia de venta." },
                { icon: "compass", title: "Asesoría patrimonial", text: "Criterio local para evaluar tu próxima inversión." },
              ] as const).map((service) => (
                <button key={service.title} type="button" onClick={() => contact(service.title)} className="flex w-full items-center gap-4 border-b border-ivory/25 py-6 text-left hover:text-amber">
                  <span className="text-amber"><Icon name={service.icon} size={22} /></span>
                  <span className="flex-1">
                    <span className="block font-editorial text-[1.85rem] leading-none">{service.title}</span>
                    <span className="mt-2 block text-sm text-ivory/80">{service.text}</span>
                  </span>
                  <Icon name="arrow" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="nosotros" className={`${wrap} py-16 lg:py-28`}>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className={`${heading} lg:col-span-5`}>Una inmobiliaria de autor</h2>
            <p className="max-w-[34rem] font-editorial text-[clamp(1.4rem,2vw,1.8rem)] leading-[1.3] text-ink/85 lg:col-span-6 lg:col-start-7">Áurea Residencial trabaja con un catálogo breve. Cada inmueble se presenta por su arquitectura, su materia y el modo en que se habita.</p>
          </div>
          <div id="asesores" className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-3 lg:mt-16">
            {agents.map((agent) => (
              <article key={agent.name} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-olive/10">
                  <Photo image={agent.image} alt={agent.name} width={720} height={960} className="photo-zoom object-[50%_12%]" />
                </div>
                <h3 className="mt-4 font-editorial text-[2rem] leading-none">{agent.name}</h3>
                <p className="mt-2 text-sm text-ink/70">{agent.role}</p>
                <button type="button" onClick={() => contact(`Consulta con ${agent.name}`)} className={`${textLink} mt-3`}>Contactar <span className="sr-only">con {agent.name}</span><Icon name="arrow" size={16} /></button>
              </article>
            ))}
          </div>
        </section>

        <section id="vender" className="bg-white">
          <div className="grid lg:grid-cols-12">
            <div className={`${wrap} flex flex-col items-start justify-center py-16 lg:col-span-6 lg:py-28`}>
              <h2 className={heading}>El valor de tu propiedad</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-pretty text-ink/75">Si deseas vender, preparamos una presentación precisa para compradores que buscan arquitectura y no solo metros cuadrados.</p>
              <button type="button" onClick={() => contact("Valoración de mi propiedad")} className={`${primary} mt-8`}>Solicitar valoración <Icon name="arrow" size={17} /></button>
            </div>
            <div className="relative min-h-[280px] overflow-hidden bg-olive/10 lg:col-span-6 lg:min-h-[560px]">
              <Photo image="hero" alt="Muro de piedra caliza con lámparas de latón y un olivo junto al ventanal" width={1536} height={1024} className="absolute inset-0 origin-[100%_12%] scale-[1.9]" />
            </div>
          </div>
        </section>

        <section id="contacto" className="border-t border-ink/10 py-16 lg:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <h2 tabIndex={-1} id="contacto-titulo" className={heading}>Cuéntanos qué buscas</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-ink/75">Compra, renta, venta o una primera conversación. El formulario de esta demostración abre un borrador de correo; no envía ni guarda tus datos.</p>
            </div>
            <form onSubmit={submitContact} className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              <label className="grid gap-1.5 text-sm font-semibold">Nombre<input required name="nombre" autoComplete="name" className="min-h-12 w-full border border-ink/15 bg-white px-3 font-normal" /></label>
              <label className="grid gap-1.5 text-sm font-semibold">Correo electrónico<input required name="correo" type="email" autoComplete="email" className="min-h-12 w-full border border-ink/15 bg-white px-3 font-normal" /></label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Asunto<input required value={subject} onChange={(e) => setSubject(e.target.value)} className="min-h-12 w-full border border-ink/15 bg-white px-3 font-normal" /></label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Mensaje<textarea required name="mensaje" rows={4} className="w-full border border-ink/15 bg-white p-3 font-normal" /></label>
              <button type="submit" className={`${primary} w-fit sm:col-span-2`}>Abrir borrador de correo <Icon name="arrow" size={17} /></button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-10 text-ivory">
        <div className={wrap}>
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-ivory/20 pb-6">
            <Brand tone="text-ivory" />
            <nav aria-label="Pie de página" className="flex flex-wrap gap-x-5 text-sm">
              {[{ name: "Propiedades", id: "propiedades" }, { name: "Nosotros", id: "nosotros" }, { name: "Vender", id: "vender" }, { name: "Contacto", id: "contacto" }].map((item) => (
                <a key={item.id} href={`#${item.id}`} className="flex min-h-11 items-center hover:text-amber">{item.name}</a>
              ))}
            </nav>
          </div>
          <p className="mt-6 text-sm text-ivory/80">© {new Date().getFullYear()} Áurea Residencial · Catálogo de demostración</p>
        </div>
      </footer>

      {modal === "saved" && (
        <Modal title="Tus favoritos" onClose={() => setModal(null)}>
          {saved.length === 0 ? <p className="leading-relaxed text-ink/70">Aún no has guardado propiedades. Usa el corazón del catálogo para añadirlas a esta lista durante la sesión.</p> : <div className="grid gap-8">{properties.filter((p) => saved.includes(p.id)).map((p) => <PropertyCard key={p.id} property={p} saved toggle={() => toggle(p.id)} open={() => setModal(p)} />)}</div>}
        </Modal>
      )}
      {modal && modal !== "saved" && (
        <Modal title={modal.name} onClose={() => setModal(null)}>
          <div className="relative aspect-[16/10] overflow-hidden bg-olive/10"><Photo key={modal.id} image={modal.image} alt={modal.name} eager /></div>
          <p className="mt-4 text-sm font-semibold text-olive">{modal.status} · {modal.mode} · {formatPrice(modal.price)}{modal.mode === "Rentar" ? " / mes" : ""}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-ink/70"><Icon name="pin" size={16} />{modal.place}, {modal.city}</p>
          <p className="my-4 leading-relaxed">{modal.description}</p>
          <Specs property={modal} />
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => contact(`Información sobre ${modal.name}`)} className={primary}>Consultar propiedad <Icon name="arrow" size={17} /></button>
            <button type="button" aria-pressed={saved.includes(modal.id)} onClick={() => toggle(modal.id)} className={outline}><Icon name="heart" size={17} filled={saved.includes(modal.id)} />{saved.includes(modal.id) ? "Guardada" : "Guardar"}</button>
          </div>
        </Modal>
      )}
    </>
  )
}
