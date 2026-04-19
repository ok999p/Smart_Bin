import { Play, RotateCcw } from 'lucide-react'
import {
  MANUAL_BUTTONS,
  RESULT_SCREEN_IDS,
  SCREEN_STATES,
} from '../data/smartBinContent'
import { cn } from '../lib/cn'

function ManualPad({
  activeId,
  selectedResultId,
  onSelectResult,
  onSelectScreen,
  onStartWorkflow,
  onReset,
}) {
  return (
    <section className="glass-panel flex h-full flex-col p-4">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-lg font-semibold text-[#365746]">Manual</p>
          <p className="text-sm text-[#7e9389]">ทดสอบการทำงานของหน้าจอ</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff2eb] text-[#c67958] transition hover:bg-[#ffe8db]"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onStartWorkflow(selectedResultId)}
        className="mb-4 flex items-center justify-center gap-2 rounded-[22px] bg-[#7dcd69] px-4 py-3 font-semibold text-white shadow-[0_14px_24px_rgba(125,205,105,0.22)] transition hover:brightness-105"
      >
        <Play className="h-5 w-5" />
        จำลองสัญญาณเซ็นเซอร์
      </button>

      <div className="mb-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8a9f95]">
          ผลลัพธ์ปลายทาง
        </p>
        <div className="grid grid-cols-2 gap-2">
          {RESULT_SCREEN_IDS.map((id) => {
            const screen = SCREEN_STATES[id]
            const active = selectedResultId === id

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectResult(id)}
                className={cn(
                  'rounded-[18px] px-3 py-3 text-sm font-semibold transition',
                  active
                    ? 'bg-[#f4fff0] text-[#3b7a49] ring-2 ring-[#7dcd69]'
                    : 'bg-white/82 text-[#5f786d] hover:bg-white',
                )}
              >
                {screen.title}
              </button>
            )
          })}
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8a9f95]">
          เปลี่ยนหน้าทันที
        </p>
        <div className="grid h-full grid-cols-2 gap-2">
          {MANUAL_BUTTONS.map((button) => {
            const Icon = button.icon
            const active = activeId === button.id

            return (
              <button
                key={button.id}
                type="button"
                data-manual-state={button.id}
                onClick={() => onSelectScreen(button.id)}
                className={cn(
                  'flex min-h-[72px] flex-col items-center justify-center rounded-[20px] border px-3 py-2 text-center transition',
                  active
                    ? 'border-[#7dcd69] bg-[#f4fff0] text-[#3b7a49] shadow-[0_12px_20px_rgba(125,205,105,0.14)]'
                    : 'border-transparent bg-white/82 text-[#5f786d] hover:bg-white',
                )}
              >
                <div className="mb-1.5 rounded-2xl bg-[#f6faff] p-2 text-[#6686a5]">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold">{button.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ManualPad
