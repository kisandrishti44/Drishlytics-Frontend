import logoImage from '../../assets/logo.jpg'

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10">
        <img src={logoImage} alt="Infyra Innovations" className="h-full w-full object-cover" />
      </div>
      <div>
        <p className="text-lg font-semibold tracking-tight text-white">DrishLytics</p>
        <p className="text-xs uppercase tracking-[0.22em] text-white/70">Infyra Innovations</p>
      </div>
    </div>
  )
}

export default Logo
