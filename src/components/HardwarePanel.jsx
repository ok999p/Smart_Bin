import { Camera, Cpu, DoorClosed, Radar } from 'lucide-react'

const HARDWARE_META = [
  { key: 'camera', label: 'CAM', icon: Camera, tone: 'bg-[#e9f5ff] text-[#5d83ac]' },
  { key: 'ai', label: 'AI', icon: Cpu, tone: 'bg-[#f2ebff] text-[#8c68c8]' },
  { key: 'sensor', label: 'SNS', icon: Radar, tone: 'bg-[#efffe5] text-[#5c9463]' },
  { key: 'gate', label: 'GATE', icon: DoorClosed, tone: 'bg-[#fff4e6] text-[#ca8b3c]' },
]

function HardwarePanel({ hardware }) {
  return (
    <section className="glass-panel p-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-[#365746]">Hardware</p>
        <div className="rounded-full bg-[#eefcf0] px-2.5 py-1 text-[11px] font-semibold text-[#5f925e]">
          LIVE
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {HARDWARE_META.map((item) => {
          const Icon = item.icon

          return (
            <div key={item.key} className="rounded-[18px] bg-white/78 p-2.5">
              <div className={`mb-2 inline-flex rounded-2xl p-2 ${item.tone}`}>
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8a9f95]">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#486856]">
                {hardware[item.key]}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default HardwarePanel
