import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronRight, RotateCcw } from 'lucide-react'
import CameraViewport from './components/CameraViewport'
import {
  SCREEN_STATES,
  WORKFLOW_DELAYS,
} from './data/smartBinContent'

const TEST_SEQUENCE = ['idle', 'camera', 'analyzing', 'result', 'ready']
const TEST_RESULT_ORDER = ['recycle', 'general', 'hazardous', 'fresh', 'retake']

function App() {
  const timerRef = useRef(null)
  const [screenId, setScreenId] = useState('idle')
  const [selectedResultId, setSelectedResultId] = useState('recycle')
  const [isWorkflowRunning, setIsWorkflowRunning] = useState(false)

  const screen = SCREEN_STATES[screenId]

  const clearWorkflowTimer = useCallback(() => {
    window.clearTimeout(timerRef.current)
  }, [])

  const stopWorkflow = useCallback(() => {
    clearWorkflowTimer()
    setIsWorkflowRunning(false)
  }, [clearWorkflowTimer])

  const goToScreen = useCallback((nextScreenId) => {
    stopWorkflow()
    setScreenId(nextScreenId)
  }, [stopWorkflow])

  const resetToIdle = useCallback(() => {
    stopWorkflow()
    setScreenId('idle')
  }, [stopWorkflow])

  const startWorkflow = useCallback((resultId = selectedResultId) => {
    clearWorkflowTimer()
    setSelectedResultId(resultId)
    setIsWorkflowRunning(true)
    setScreenId('camera')
  }, [clearWorkflowTimer, selectedResultId])

  const goToNextTestScreen = useCallback(() => {
    stopWorkflow()

    const currentStepId = ['recycle', 'general', 'hazardous', 'fresh', 'retake'].includes(
      screenId,
    )
      ? 'result'
      : screenId
    const currentIndex = TEST_SEQUENCE.indexOf(currentStepId)
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % TEST_SEQUENCE.length
    const nextStep = TEST_SEQUENCE[nextIndex]

    if (nextStep === 'result') {
      setScreenId(selectedResultId)
      return
    }

    setScreenId(nextStep)
  }, [screenId, selectedResultId, stopWorkflow])

  const cycleTestResult = useCallback(() => {
    stopWorkflow()
    setSelectedResultId((current) => {
      const currentIndex = TEST_RESULT_ORDER.indexOf(current)
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % TEST_RESULT_ORDER.length
      return TEST_RESULT_ORDER[nextIndex]
    })

    if (['recycle', 'general', 'hazardous', 'fresh', 'retake'].includes(screenId)) {
      setScreenId((current) => {
        const currentIndex = TEST_RESULT_ORDER.indexOf(current)
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % TEST_RESULT_ORDER.length
        return TEST_RESULT_ORDER[nextIndex]
      })
    }
  }, [screenId, stopWorkflow])

  useEffect(() => {
    window.smartBinControls = {
      setScreen: goToScreen,
      startWorkflow,
      reset: resetToIdle,
      setResult: setSelectedResultId,
    }

    return () => {
      delete window.smartBinControls
    }
  }, [goToScreen, resetToIdle, selectedResultId, startWorkflow])

  useEffect(() => {
    clearWorkflowTimer()

    if (!isWorkflowRunning) {
      return undefined
    }

    if (screenId === 'camera') {
      timerRef.current = window.setTimeout(() => {
        setScreenId('analyzing')
      }, WORKFLOW_DELAYS.camera)
    } else if (screenId === 'analyzing') {
      timerRef.current = window.setTimeout(() => {
        setScreenId(selectedResultId)
      }, WORKFLOW_DELAYS.analyzing)
    } else if (
      ['recycle', 'general', 'hazardous', 'fresh', 'retake'].includes(screenId)
    ) {
      timerRef.current = window.setTimeout(() => {
        setScreenId('ready')
      }, WORKFLOW_DELAYS.result)
    } else if (screenId === 'ready') {
      timerRef.current = window.setTimeout(() => {
        setIsWorkflowRunning(false)
        setScreenId('idle')
      }, WORKFLOW_DELAYS.ready)
    }

    return () => clearWorkflowTimer()
  }, [clearWorkflowTimer, isWorkflowRunning, screenId, selectedResultId])

  useEffect(() => () => clearWorkflowTimer(), [clearWorkflowTimer])

  return (
    <main className="relative h-screen overflow-hidden px-4 py-4 text-[#2f5845] sm:px-5">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute left-[-3rem] top-[-2rem] h-52 w-52 rounded-full bg-[#ffdce7]/70 blur-3xl" />
        <div className="absolute right-[-2rem] top-12 h-44 w-44 rounded-full bg-[#d9f1ff]/80 blur-3xl" />
        <div className="absolute bottom-[-2rem] left-1/3 h-56 w-56 rounded-full bg-[#dbffd6]/75 blur-3xl" />
      </div>

      <section className="mx-auto flex h-full max-w-[1280px] rounded-[36px] border border-white/70 bg-white/45 p-4 shadow-[0_24px_80px_rgba(117,153,134,0.18)] backdrop-blur-xl">
        <section className="relative min-h-0 flex-1 overflow-hidden rounded-[32px]">
          <CameraViewport screen={screen} />

          <div className="absolute bottom-5 right-5 z-30 flex items-center gap-2 rounded-[22px] border border-white/85 bg-white/86 px-3 py-3 shadow-xl backdrop-blur">
            <div className="pr-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8aa095]">
                Test
              </p>
              <p className="text-sm font-semibold text-[#486856]">
                ผลลัพธ์: {SCREEN_STATES[selectedResultId].title}
              </p>
            </div>

            <button
              type="button"
              onClick={cycleTestResult}
              className="rounded-full bg-[#eef6ff] px-3 py-2 text-xs font-semibold text-[#58789a] transition hover:bg-[#e1efff]"
            >
              เปลี่ยนผลลัพธ์
            </button>

            <button
              type="button"
              onClick={resetToIdle}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff2eb] text-[#c67958] transition hover:bg-[#ffe8db]"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={goToNextTestScreen}
              className="flex items-center gap-2 rounded-full bg-[#7dcd69] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(125,205,105,0.25)] transition hover:brightness-105"
            >
              ถัดไป
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
