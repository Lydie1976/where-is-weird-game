import { useMemo, useState } from 'react'
import { cases } from './data/cases'
import './App.css'

const titles = [
  { min: 0, label: '初級觀察員' },
  { min: 4, label: '線索獵人' },
  { min: 8, label: '邏輯神探' },
]

function App() {
  const [screen, setScreen] = useState('home')
  const [caseIndex, setCaseIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [status, setStatus] = useState('answering')
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)

  const currentCase = cases[Math.min(caseIndex, cases.length - 1)]
  const progress = useMemo(
    () => (screen === 'result' ? 100 : Math.round(((caseIndex + 1) / cases.length) * 100)),
    [caseIndex, screen],
  )

  const startGame = () => {
    setScreen('game')
    setCaseIndex(0)
    setSelectedOption(null)
    setStatus('answering')
    setScore(0)
    setCorrectCount(0)
  }

  const submitAnswer = () => {
    if (selectedOption === null || status !== 'answering') return

    if (selectedOption === currentCase.answer) {
      setStatus('correct')
      setScore((value) => value + 100)
      setCorrectCount((value) => value + 1)
      return
    }

    setStatus('wrong')
  }

  const nextCase = () => {
    if (caseIndex >= cases.length - 1) {
      setScreen('result')
      return
    }

    setCaseIndex((value) => value + 1)
    setSelectedOption(null)
    setStatus('answering')
  }

  const retryAnswer = () => {
    setSelectedOption(null)
    setStatus('answering')
  }

  const detectiveTitle = titles
    .filter((title) => correctCount >= title.min)
    .at(-1).label

  if (screen === 'home') {
    return (
      <main className="app-shell home-screen">
        <section className="hero-panel">
          <div className="logo-mark" aria-hidden="true">
            ?
          </div>
          <p className="eyebrow">超短邏輯推理遊戲</p>
          <h1>哪裡怪怪的？</h1>
          <p className="intro">
            讀案件、看線索、抓出說詞裡的小漏洞。每關只要 20 到 40 秒，適合通勤、睡前和全家一起破案。
          </p>
          <button className="primary-action" type="button" onClick={startGame}>
            開始破案
          </button>
        </section>

        <section className="how-to-card" aria-label="玩法說明">
          <span>1. 看故事</span>
          <span>2. 對照線索</span>
          <span>3. 找出矛盾</span>
        </section>
      </main>
    )
  }

  if (screen === 'result') {
    return (
      <main className="app-shell result-screen">
        <section className="case-card result-card">
          <div className="logo-mark small" aria-hidden="true">
            ✓
          </div>
          <p className="eyebrow">案件結算</p>
          <h1>{detectiveTitle}</h1>
          <div className="result-grid">
            <div>
              <strong>{score}</strong>
              <span>總分</span>
            </div>
            <div>
              <strong>
                {correctCount}/{cases.length}
              </strong>
              <span>答對題數</span>
            </div>
          </div>
          <p className="result-copy">
            {correctCount >= 8
              ? '你的觀察力很銳利，細節幾乎逃不過你。'
              : '你已經抓到推理的節奏了，再玩一次會更快看出漏洞。'}
          </p>
          <button className="primary-action" type="button" onClick={startGame}>
            重新破案
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell game-screen">
      <header className="game-header">
        <div>
          <span className="eyebrow">第 {caseIndex + 1} 關</span>
          <strong>{currentCase.title}</strong>
        </div>
        <div className="score-pill">{score} 分</div>
      </header>

      <div className="progress-track" aria-label={`進度 ${progress}%`}>
        <div style={{ width: `${progress}%` }} />
      </div>

      <section className={`case-card ${status === 'correct' ? 'solved' : ''}`}>
        <p className="case-kicker">案件描述</p>
        <h1>{currentCase.title}</h1>
        <p className="story">{currentCase.story}</p>

        <div className="clue-box">
          <h2>線索</h2>
          <ul>
            {currentCase.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ul>
        </div>

        <div className="options-grid" aria-label="答案選項">
          {currentCase.options.map((option, index) => (
            <button
              className={selectedOption === index ? 'option-card selected' : 'option-card'}
              disabled={status === 'correct'}
              key={option}
              onClick={() => setSelectedOption(index)}
              type="button"
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>

        {status === 'correct' && (
          <div className="feedback success">
            <strong>你發現漏洞了！</strong>
            <p>{currentCase.explanation}</p>
            <button className="primary-action" type="button" onClick={nextCase}>
              {caseIndex === cases.length - 1 ? '查看結算' : '下一關'}
            </button>
          </div>
        )}

        {status === 'wrong' && (
          <div className="feedback hint">
            <strong>再觀察一下</strong>
            <p>{currentCase.hint}</p>
            <button className="secondary-action" type="button" onClick={retryAnswer}>
              重新作答
            </button>
          </div>
        )}

        {status === 'answering' && (
          <button
            className="primary-action sticky-action"
            disabled={selectedOption === null}
            type="button"
            onClick={submitAnswer}
          >
            作答
          </button>
        )}
      </section>
    </main>
  )
}

export default App
