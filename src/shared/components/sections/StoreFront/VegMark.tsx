import clsx from 'clsx'

/** Indian food-label mark: green square + dot for veg, red square + triangle for non-veg. */
export default function VegMark({ veg, className }: { veg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={veg ? 'Veg' : 'Non-veg'}
      title={veg ? 'Veg' : 'Non-veg'}
      className={clsx(
        'inline-flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-[3px] border-[1.5px] bg-white align-[-2px]',
        veg ? 'border-[#1E8E3E]' : 'border-[#C62828]',
        className,
      )}
    >
      {veg ? (
        <span className="h-[6px] w-[6px] rounded-full bg-[#1E8E3E]" />
      ) : (
        <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-[#C62828]" />
      )}
    </span>
  )
}
