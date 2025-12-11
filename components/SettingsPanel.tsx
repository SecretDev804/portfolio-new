'use client'

import { useEffect, useState } from 'react'

const colors = [
  { id: 1, color: '#07C42C', name: 'Green' },
  { id: 2, color: '#f8c736', name: 'Yellow' },
  { id: 3, color: '#f5772e', name: 'Orange' },
  { id: 4, color: '#2ac6f8', name: 'Blue' },
  { id: 5, color: '#8dca37', name: 'Lime' },
  { id: 6, color: '#6c34fa', name: 'Purple' },
  { id: 7, color: '#f14444', name: 'Red' },
  { id: 8, color: '#e14392', name: 'Pink' },
]

export default function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeColor, setActiveColor] = useState(1)

  useEffect(() => {
    const savedColor = localStorage.getItem('selectedColorIndex')
    if (savedColor) {
      setActiveColor(parseInt(savedColor))
      document.body.setAttribute('data-color-primary', `color-primary-${savedColor}`)
    }
  }, [])

  const handleColorChange = (colorId: number) => {
    setActiveColor(colorId)
    document.body.setAttribute('data-color-primary', `color-primary-${colorId}`)
    localStorage.setItem('selectedColorIndex', colorId.toString())
  }

  const togglePanel = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Pinned Settings Button */}
      <div className="settings-trigger" onClick={togglePanel}>
        <svg className="gear-icon" width="22" height="22" viewBox="0 0 24 24" fill="#000000">
          <path d="M19.43 12.98c.04-.32.07-.64.07-.98 0-.34-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98 0 .33.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
        </svg>
      </div>

      {/* Overlay */}
      <div 
        className={`settings-overlay ${isOpen ? 'active' : ''}`} 
        onClick={() => setIsOpen(false)}
      />

      {/* Settings Panel */}
      <div className={`settings-panel ${isOpen ? 'active' : ''}`}>
        <div className="settings-panel-header">
          <h4>Configuration</h4>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="settings-panel-content">
          <div className="settings-section">
            <h6 className="settings-label">COLORS</h6>
            <div className="color-options">
              {colors.map((c) => (
                <button
                  key={c.id}
                  className={`color-option ${activeColor === c.id ? 'active' : ''}`}
                  style={{ backgroundColor: c.color }}
                  onClick={() => handleColorChange(c.id)}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .settings-trigger {
          position: fixed;
          left: 20px;
          top: 100px;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 1000;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }

        .settings-trigger:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 30px rgba(0,0,0,0.4);
        }

        .settings-trigger :global(.gear-icon) {
          animation: spin 10s linear infinite;
          flex-shrink: 0;
        }

        .settings-trigger:hover :global(.gear-icon) {
          animation-play-state: paused;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .settings-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.6);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 1001;
          backdrop-filter: blur(4px);
        }

        .settings-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .settings-panel {
          position: fixed;
          top: 0;
          right: -400px;
          width: 360px;
          max-width: 90vw;
          height: 100vh;
          background: linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%);
          z-index: 1002;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -10px 0 40px rgba(0,0,0,0.5);
          display: flex;
          flex-direction: column;
        }

        .settings-panel.active {
          right: 0;
        }

        .settings-panel-header {
          padding: 24px 28px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .settings-panel-header h4 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--white);
        }

        .close-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.2);
          background: transparent;
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: var(--primary);
          border-color: var(--primary);
          color: var(--black);
        }

        .settings-panel-content {
          padding: 28px;
          flex: 1;
          overflow-y: auto;
        }

        .settings-section {
          margin-bottom: 32px;
        }

        .settings-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.6);
          margin-bottom: 16px;
        }

        .color-options {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .color-option {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 3px solid transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .color-option:hover {
          transform: scale(1.15);
        }

        .color-option.active {
          border-color: var(--white);
          box-shadow: 0 0 0 3px rgba(255,255,255,0.2);
        }

        .color-option.active::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: var(--white);
          font-size: 18px;
          font-weight: bold;
          text-shadow: 0 1px 3px rgba(0,0,0,0.5);
        }

        @media (max-width: 767px) {
          .settings-trigger {
            left: 15px;
            top: 80px;
            width: 40px;
            height: 40px;
          }
          
          .settings-trigger svg {
            width: 18px;
            height: 18px;
          }
        }
      `}</style>
    </>
  )
}
