import { FaRotateRight, FaSkull, FaTrophy } from 'react-icons/fa6'
import { useGame } from '../../context/GameContext'

function GameOver() {
  const { status, score, coins, bestScore, startGame } = useGame()

  if (status !== 'over') return null

  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur-md">
      <div className="w-full max-w-md rounded-3xl border border-red-400/20 bg-gradient-to-br from-slate-900 to-slate-950 p-8 text-center text-white shadow-2xl">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-3xl text-red-400">
          <FaSkull />
        </div>

        <div className="mt-5 text-xs font-black tracking-[0.4em] text-red-300">
          RUN COMPLETED
        </div>

        <h2 className="mt-2 text-4xl font-black">GAME OVER</h2>

        <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-xs font-bold tracking-widest text-slate-400">
            FINAL DISTANCE SCORE
          </div>
          <div className="mt-2 text-5xl font-black text-cyan-300">
            {Math.floor(score).toLocaleString()}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/5 p-4">
            <div className="text-xs text-slate-400">COINS</div>
            <div className="mt-1 text-2xl font-black text-yellow-300">{coins}</div>
          </div>

          <div className="rounded-xl bg-white/5 p-4">
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <FaTrophy className="text-yellow-400" />
              BEST SCORE
            </div>
            <div className="mt-1 text-2xl font-black text-white">{bestScore}</div>
          </div>
        </div>

        <button
          onClick={startGame}
          className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-black text-slate-950 shadow-lg transition hover:scale-[1.02]"
        >
          <FaRotateRight />
          RUN AGAIN
        </button>

      </div>
    </div>
  )
}

export default GameOver
