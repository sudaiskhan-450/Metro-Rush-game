import { FaPlay, FaTrain, FaArrowLeft, FaArrowRight, FaArrowDown, FaArrowUp } from 'react-icons/fa'
import { useGame } from '../../context/GameContext'

function StartScreen() {
  const { status, startGame, bestScore } = useGame()

  if (status !== 'ready') return null

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center overflow-y-auto bg-slate-950/65 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[2rem] border border-white/15 bg-gradient-to-br from-slate-900/95 via-slate-950/95 to-blue-950/95 p-7 text-center text-white shadow-2xl sm:p-10">

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 text-4xl text-cyan-300 shadow-lg shadow-cyan-500/10">
          <FaTrain />
        </div>

        <div className="text-xs font-black tracking-[0.5em] text-cyan-300">
          THE CITY IS YOUR TRACK
        </div>

        <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-6xl">
          METRO <span className="text-cyan-400">RUSH</span>
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-slate-300">
          Run through the metro, dodge obstacles, escape trains and collect coins.
        </p>

        <div className="my-7 grid grid-cols-4 gap-2">
          {[
            { icon: FaArrowLeft, label: 'LEFT' },
            { icon: FaArrowRight, label: 'RIGHT' },
            { icon: FaArrowUp, label: 'JUMP' },
            { icon: FaArrowDown, label: 'SLIDE' }
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
              <Icon className="mx-auto text-xl text-cyan-300" />
              <div className="mt-2 text-[9px] font-black tracking-widest text-slate-400">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-6 text-xs text-slate-400">
          Use ARROW KEYS or A / D / W / S. SPACE to jump.
        </div>

        <button
          onClick={startGame}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-sm font-black tracking-[0.2em] text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
        >
          <FaPlay />
          START RUN
        </button>

        <div className="mt-5 text-xs text-slate-400">
          BEST SCORE: <span className="font-bold text-yellow-300">{bestScore}</span>
        </div>
      </div>
    </div>
  )
}

export default StartScreen
