import { useState } from 'react'

function App() {
  const [activeButton, setActiveButton] = useState(null)

  const drumSounds = {
    w: '/sounds/crash.mp3',
    a: '/sounds/kick-bass.mp3',
    s: '/sounds/snare.mp3',
    d: '/sounds/tom-1.mp3',
    j: '/sounds/tom-2.mp3',
    k: '/sounds/tom-3.mp3',
    l: '/sounds/tom-4.mp3'
  }

  const playSound = (key) => {
    const audio = new Audio(drumSounds[key])
    audio.play()
    
    setActiveButton(key)
    setTimeout(() => setActiveButton(null), 100)
  }

  const handleKeyDown = (e) => {
    if (drumSounds[e.key]) {
      playSound(e.key)
    }
  }

  return (
    <div className="App" onKeyDown={handleKeyDown} tabIndex={0}>
      <h1>Welcom to Drum🥁Kit</h1>

      <div className="buttons">
        <button onClick={() => playSound('w')} className={activeButton === 'w' ? 'active' : ''}>w</button>
        <button onClick={() => playSound('a')} className={activeButton === 'a' ? 'active' : ''}>a</button>
        <button onClick={() => playSound('s')} className={activeButton === 's' ? 'active' : ''}>s</button>
        <button onClick={() => playSound('d')} className={activeButton === 'd' ? 'active' : ''}>d</button>
        <button onClick={() => playSound('j')} className={activeButton === 'j' ? 'active' : ''}>j</button>
        <button onClick={() => playSound('k')} className={activeButton === 'k' ? 'active' : ''}>k</button>
        <button onClick={() => playSound('l')} className={activeButton === 'l' ? 'active' : ''}>l</button>
      </div>

      <p>Made by Saurav</p>
    </div>
  )
}

export default App