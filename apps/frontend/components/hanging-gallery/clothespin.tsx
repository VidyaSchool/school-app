export function Clothespin() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-[12px] left-1/2 z-20 flex h-[20px] w-[7px] -translate-x-1/2 flex-col items-center justify-between rounded-[2px] bg-neutral-800 dark:bg-white py-[3px] shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
    >
      <span className="h-[1px] w-full bg-white/40 dark:bg-black/25" />
    </span>
  )
}
