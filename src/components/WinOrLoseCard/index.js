import './index.css'

const WinOrLoseCard = props => {
  const {loseOrWin, score, onClickPlayAgain} = props

  const playAgain = () => {
    onClickPlayAgain()
  }

  const imgUrl =
    loseOrWin === 'Lose' && score !== 12
      ? 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'

  return (
    <div className="win-or-lose-card-container">
      <div className="win-or-loss-container">
        <h1 className="lose-or-win">You {loseOrWin}</h1>
        <p className="end-score">{score === 12 ? 'Best Score' : 'Score'}</p>
        <p className="result">{`${score}/12`}</p>
        <button type="button" className="play-again-btn" onClick={playAgain}>
          Play Again
        </button>
      </div>

      <div className="img-contaier">
        <img src={imgUrl} className="img" alt="win or lose" />
      </div>
    </div>
  )
}

export default WinOrLoseCard
