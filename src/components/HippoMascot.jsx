import { cn } from '../lib/cn'

function HippoMascot({ mood = 'happy', size = 'lg' }) {
  const dimension = size === 'sm' ? 'h-24 w-24' : 'h-44 w-44'
  const faceOffset = size === 'sm' ? 'top-5' : 'top-8'
  const cheekSize = size === 'sm' ? 'h-4 w-5' : 'h-5 w-7'
  const eyeTop = size === 'sm' ? 'top-[3.2rem]' : 'top-[4.4rem]'
  const mouthTop = size === 'sm' ? 'top-[4.65rem]' : 'top-[6.3rem]'
  const earTop = size === 'sm' ? 'top-1' : 'top-2'
  const earSize = size === 'sm' ? 'h-7 w-7' : 'h-10 w-10'
  const border = 'border-[#8d7fa4]'
  const body = 'bg-[#cfc3df]'
  const dark = 'bg-[#3f3552]'

  return (
    <div className={cn('relative shrink-0', dimension)}>
      <div
        className={cn(
          'absolute left-3 rounded-full border-4 shadow-sm',
          earTop,
          earSize,
          body,
          border,
        )}
      />
      <div
        className={cn(
          'absolute right-3 rounded-full border-4 shadow-sm',
          earTop,
          earSize,
          body,
          border,
        )}
      />
      <div
        className={cn(
          'absolute inset-x-1/2 -translate-x-1/2 rounded-[46%] border-4 shadow-[0_18px_32px_rgba(111,92,138,0.18)]',
          faceOffset,
          'h-[72%] w-[82%]',
          body,
          border,
        )}
      >
        <div
          className={cn(
            'absolute left-[23%] rounded-full',
            cheekSize,
            'top-[58%] bg-[#ffb1be]/80 blur-[0.5px]',
          )}
        />
        <div
          className={cn(
            'absolute right-[23%] rounded-full',
            cheekSize,
            'top-[58%] bg-[#ffb1be]/80 blur-[0.5px]',
          )}
        />
        <div className="absolute left-1/2 top-[56%] h-10 w-14 -translate-x-1/2 rounded-[45%] border-4 border-[#9b8cb1] bg-[#fbf7fd]">
          <div className="absolute left-3 top-3 h-2.5 w-2.5 rounded-full bg-[#9b8cb1]" />
          <div className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#9b8cb1]" />
        </div>
        <div className={cn('absolute left-[32%]', eyeTop)}>
          {mood === 'thinking' ? (
            <div className="h-1.5 w-3 rounded-full bg-[#3f3552]" />
          ) : (
            <div className={cn('h-3.5 w-3.5 rounded-full', dark)} />
          )}
        </div>
        <div className={cn('absolute right-[32%]', eyeTop)}>
          {mood === 'alert' ? (
            <div className="h-4 w-1 rounded-full bg-[#3f3552]" />
          ) : mood === 'proud' ? (
            <div className="h-1.5 w-3 rounded-full bg-[#3f3552]" />
          ) : (
            <div className={cn('h-3.5 w-3.5 rounded-full', dark)} />
          )}
        </div>
        {mood === 'happy' && (
          <div
            className={cn(
              'absolute left-1/2 h-6 w-10 -translate-x-1/2 rounded-b-[999px] border-4 border-t-0 border-[#55466f] bg-[#ff7a81]',
              mouthTop,
            )}
          />
        )}
        {mood === 'focus' && (
          <div
            className={cn(
              'absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#55466f] bg-white',
              mouthTop,
            )}
          />
        )}
        {mood === 'thinking' && (
          <div
            className={cn(
              'absolute left-1/2 h-2 w-6 -translate-x-1/2 rounded-full bg-[#55466f]',
              mouthTop,
            )}
          />
        )}
        {mood === 'proud' && (
          <div
            className={cn(
              'absolute left-1/2 h-6 w-10 -translate-x-1/2 rounded-b-[999px] border-4 border-t-0 border-[#55466f] bg-[#ff7676]',
              mouthTop,
            )}
          />
        )}
        {mood === 'sad' && (
          <div
            className={cn(
              'absolute left-1/2 h-5 w-9 -translate-x-1/2 rounded-t-[999px] border-4 border-b-0 border-[#55466f]',
              mouthTop,
            )}
          />
        )}
        {mood === 'confused' && (
          <div
            className={cn(
              'absolute left-1/2 h-2 w-8 -translate-x-1/2 rounded-full bg-[#55466f]',
              mouthTop,
            )}
          />
        )}
        {mood === 'alert' && (
          <div
            className={cn(
              'absolute left-1/2 h-5 w-7 -translate-x-1/2 rounded-full border-4 border-[#55466f] bg-white',
              mouthTop,
            )}
          />
        )}
      </div>
    </div>
  )
}

export default HippoMascot
