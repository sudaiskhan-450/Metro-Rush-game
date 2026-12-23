import { FaPlay, FaRotateRight } from 'react-icons/fa6'
import { useGame } from '../../context/GameContext'

function PauseMenu() {
  const { status, pauseGame, startGame, score } = useGame()

  if (status !== 'paused') return null

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-md">
      <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900/95 p-9 text-center text-white shadow-2xl">

        <div className="text-xs font-black tracking-[0.4em] text-cyan-300">
          TAKE A BREATHER
        </div>

        <h2 className="mt-3 text-5xl font-black">PAUSED</h2>

        <div className="my-7 rounded-2xl bg-white/5 p-4">
          <div className="text-xs font-bold tracking-widest text-slate-400">
            CURRENT SCORE
          </div>
          <div className="mt-2 text-3xl font-black text-cyan-300">
            {Math.floor(score)}
          </div>
        </div>

        <button
          onClick={pauseGame}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
        >
          <FaPlay />
          RESUME RUN
        </button>

        <button
          onClick={startGame}
          className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 font-bold text-white transition hover:bg-white/10"
        >
          <FaRotateRight />
          RESTART
        </button>

      </div>
    </div>
  )
}

export default PauseMenu
