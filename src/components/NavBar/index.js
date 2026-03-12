import './index.css'

const NavBar = props => {
  const {score, topScore, loseOrWin} = props
  return (
    <div className="navbar-container">
      <h1 className="emoji-game-logo-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          className="logo"
          alt="emoji logo"
        />
        Emoji Game
      </h1>

      {loseOrWin === 'Won' || loseOrWin === 'Lose' ? (
        ''
      ) : (
        <div className="scrore-container">
          <p className="score">Score: {score}</p>
          <p className="top-score">Top Score: {topScore}</p>
        </div>
      )}
    </div>
  )
}

export default NavBar
