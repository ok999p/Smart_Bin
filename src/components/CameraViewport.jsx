import { motion as motionLib } from 'framer-motion'
import {
  Bot,
  Camera,
  CheckCircle2,
  ImageUp,
  LoaderCircle,
  ScanSearch,
} from 'lucide-react'
import HippoMascot from './HippoMascot'
import SmartBinBody from './SmartBinBody'

const MotionDiv = motionLib.div

function CameraViewport({ screen }) {
  const ResultIcon = screen.icon

  return (
    <div className="relative h-full min-h-[470px] overflow-hidden rounded-[34px] border border-white/85 bg-white/42 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)]">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${screen.theme ?? 'from-white to-white'}`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.95),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.7),_transparent_24%)]" />

      {(screen.mode === 'idle' || screen.mode === 'ready') && (
        <>
          <div className="absolute inset-x-0 top-14 text-center">
            <h2 className="text-[4.1rem] leading-none font-semibold tracking-[-0.04em] text-[#365746]">
              {screen.title}
            </h2>
            <p className="mt-3 text-xl text-[#688175]">{screen.subtitle}</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-6 pb-8">
            <div className="scale-[1.08]">
              <HippoMascot mood="happy" />
            </div>
            <SmartBinBody />
          </div>
        </>
      )}

      {screen.mode === 'camera' && (
        <>
          <div
            id="camera-stream-slot"
            className="absolute inset-8 overflow-hidden rounded-[32px] border-4 border-white/85 bg-[#163042]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(80,145,193,0.25),_rgba(9,22,33,0.5)),radial-gradient(circle_at_center,_rgba(149,214,255,0.18),_transparent_35%)]" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#101828d6] px-3 py-1 text-xs font-semibold text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
              REC
            </div>
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
              <div className="rounded-full bg-[#0f172acc] px-5 py-2 text-sm font-semibold text-white">
                พื้นที่ภาพจากกล้อง
              </div>
            </div>
            <div className="absolute left-5 top-5 h-9 w-9 rounded-tl-2xl border-l-4 border-t-4 border-white" />
            <div className="absolute right-5 top-5 h-9 w-9 rounded-tr-2xl border-r-4 border-t-4 border-white" />
            <div className="absolute bottom-5 left-5 h-9 w-9 rounded-bl-2xl border-b-4 border-l-4 border-white" />
            <div className="absolute bottom-5 right-5 h-9 w-9 rounded-br-2xl border-b-4 border-r-4 border-white" />
          </div>
          <div className="absolute inset-x-0 top-10 text-center">
            <h2 className="text-[3.3rem] leading-none font-semibold tracking-[-0.04em] text-[#31546d]">
              {screen.title}
            </h2>
            <p className="mt-2 text-lg text-[#56758f]">{screen.subtitle}</p>
          </div>
        </>
      )}

      {screen.mode === 'analyzing' && (
        <>
          <div className="absolute inset-10 flex items-center justify-center rounded-[36px] border border-white/75 bg-white/56 backdrop-blur">
            <div className="flex flex-col items-center gap-6 text-center">
              <div className="rounded-full bg-[#f4ebff] p-6 text-[#8b68c8]">
                <LoaderCircle className="h-20 w-20 animate-spin" />
              </div>
              <div>
                <h2 className="text-[3.4rem] leading-none font-semibold tracking-[-0.04em] text-[#5b558f]">
                  {screen.title}
                </h2>
                <p className="mt-3 text-xl text-[#7d74b4]">{screen.subtitle}</p>
              </div>
              <div className="w-[26rem] max-w-full">
                <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[#7f5db3]">
                  <span>AI Detect</span>
                  <span>{screen.progress}%</span>
                </div>
                <div className="h-4 rounded-full bg-[#eadffd]">
                  <MotionDiv
                    className="h-full rounded-full bg-gradient-to-r from-[#9c79f1] to-[#dcbcff]"
                    initial={{ width: 0 }}
                    animate={{ width: `${screen.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {screen.mode === 'result' && (
        <div className="absolute inset-0 flex items-center justify-center px-10">
          <div className="flex w-full max-w-[44rem] flex-col items-center gap-8 rounded-[40px] border border-white/80 bg-white/78 px-10 py-12 text-center shadow-xl">
            <div className={`rounded-full p-6 ${screen.resultTone}`}>
              <ResultIcon className="h-20 w-20" />
            </div>
            <div>
              <h2 className="text-[3.6rem] leading-none font-semibold tracking-[-0.05em] text-[#305543]">
                {screen.title}
              </h2>
              <p className="mt-4 text-2xl text-[#6b8277]">{screen.subtitle}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default CameraViewport
