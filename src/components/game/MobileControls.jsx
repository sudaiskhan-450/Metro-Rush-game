import { useRef } from 'react'
import { FaArrowLeft, FaArrowRight, FaArrowUp, FaArrowDown } from 'react-icons/fa6'
import { useGame } from '../../context/GameContext'

function MobileControls() {
  const { status } = useGame()
  const touchStart = useRef(null)

  const sendControl = (action) => {
    if (status !== 'playing') return
    window.dispatchEvent(new CustomEvent('metro:control', {
      detail: { action }
    }))
  }

  const startSwipe = (e) => {
    if (e.target.closest('button')) return
    const touch = e.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const endSwipe = (e) => {
    if (!touchStart.current || status !== 'playing') return

    const touch = e.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 35) return

    if (Math.abs(dx) > Math.abs(dy)) {
      sendControl(dx > 0 ? 'right' : 'left')
    } else {
      sendControl(dy < 0 ? 'jump' : 'slide')
    }
  }

  if (status !== 'playing') return null

  const buttonStyle = {
    width: 57,
    height: 57,
    borderRadius: 18,
    border: '1px solid rgba(255,255,255,.25)',
    background: 'rgba(8,20,35,.72)',
    color: '#67e8f9',
    fontSize: 19,
    display: 'grid',
    placeItems: 'center',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 5px 20px rgba(0,0,0,.3)',
    touchAction: 'none',
    userSelect: 'none'
  }

  const press = (e, action) => {
    e.preventDefault()
    e.stopPropagation()
    sendControl(action)
  }

  return (
    <div
      onTouchStart={startSwipe}
      onTouchEnd={endSwipe}
      onTouchCancel={() => { touchStart.current = null }}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 30,
        pointerEvents: 'none',
        touchAction: 'none',
        userSelect: 'none'
      }}
    >
      <div style={{
        position: 'absolute',
        left: 15,
        bottom: 17,
        display: 'flex',
        gap: 10,
        pointerEvents: 'auto'
      }}>
        <button
          aria-label="Move left"
          style={buttonStyle}
          onPointerDown={(e) => press(e, 'left')}
        ><FaArrowLeft /></button>
        <button
          aria-label="Move right"
          style={buttonStyle}
          onPointerDown={(e) => press(e, 'right')}
        ><FaArrowRight /></button>
      </div>

      <div style={{
        position: 'absolute',
        right: 15,
        bottom: 17,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        pointerEvents: 'auto'
      }}>
        <button
          aria-label="Jump"
          style={buttonStyle}
          onPointerDown={(e) => press(e, 'jump')}
        ><FaArrowUp /></button>
        <button
          aria-label="Slide"
          style={buttonStyle}
          onPointerDown={(e) => press(e, 'slide')}
        ><FaArrowDown /></button>
      </div>
    </div>
  )
}

export default MobileControls
