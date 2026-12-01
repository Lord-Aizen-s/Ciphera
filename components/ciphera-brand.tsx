import Image from "next/image"

type CipheraBrandProps = {
  compact?: boolean
}

export function CipheraBrand({ compact = false }: CipheraBrandProps) {
  const size = compact ? 32 : 44

  return (
    <span className="flex min-w-0 items-center gap-3">
      <Image
        src="/ciphera-round.png"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={`shrink-0 rounded-full ring-1 ring-primary/40 ${compact ? "size-8" : "size-11"}`}
      />
      <span className="min-w-0">
        <span className="block text-[17px] font-semibold tracking-[-0.04em]">Ciphera</span>
        {!compact && (
          <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Private by design
          </span>
        )}
      </span>
    </span>
  )
}
