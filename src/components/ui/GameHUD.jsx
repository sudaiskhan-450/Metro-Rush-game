import { FaCoins, FaTrophy, FaGaugeHigh, FaPause } from 'react-icons/fa6'
import { useGame } from '../../context/GameContext'

function GameHUD() {
  const { score, coins, status, pauseGame, speed } = useGame()

  if (status !== 'playing') return null

  const progress = Math.min((speed / 42) * 100, 100)

  return (
    <div className="absolute inset-x-0 top-0 z-20 px-4 pt-5 sm:px-8 pointer-events-none">
      <div className="flex items-start justify-between gap-3">

        <div>
          <div className="text-xs font-black tracking-[0.35em] text-cyan-300">
            METRO RUSH
          </div>

          <div className="mt-3 flex flex-wrap gap-2">

            <div className="min-w-28 rounded-2xl border border-white/15 bg-slate-950/75 px-4 py-3 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400">
                <FaTrophy className="text-yellow-400" />
                DISTANCE SCORE
              </div>
              <div className="mt-1 text-2xl font-black tabular-nums text-white">
                {Math.floor(score).toLocaleString()}
              </div>
            </div>

            <div className="min-w-24 rounded-2xl border border-white/15 bg-slate-950/75 px-4 py-3 shadow-xl backdrop-blur-xl">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400">
                <FaCoins className="text-yellow-400" />
                COINS
              </div>
              <div className="mt-1 text-2xl font-black tabular-nums text-yellow-300">
                {coins}
              </div>
            </div>

          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <button
            onClick={pauseGame}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-slate-950/80 text-white shadow-xl backdrop-blur-xl transition hover:scale-105 hover:bg-cyan-500"
            aria-label="Pause game"
          >
            <FaPause />
          </button>

          <div className="w-28 rounded-2xl border border-white/15 bg-slate-950/75 p-3 backdrop-blur-xl sm:w-36">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <span className="flex items-center gap-1.5">
                <FaGaugeHigh className="text-cyan-400" />
                SPEED
              </span>
              <span>{speed}</span>
            </div>

            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default GameHUD
