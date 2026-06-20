/** Top navigation: Falcon logo and single-piece title. */
export function TopNav() {
  return (
    <header className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-5">
        {/* Falcon logo */}
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl">
          <img
            src="/falcon-logo.png"
            alt="Falcon"
            className="h-full w-full object-cover"
          />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-warm-white sm:text-4xl">
          Falcon Charter Pricing Tool
        </h1>
      </div>
    </header>
  )
}
