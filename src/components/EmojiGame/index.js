import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

class EmojiGame extends Component {
  state = {score: 0, topScore: 0, clickedEmojisList: [], loseOrWin: ''}

  shuffledEmojisList = id => {
    const {emojisList} = this.props
    const {clickedEmojisList, score} = this.state

    if (clickedEmojisList.includes(id)) {
      this.setState({loseOrWin: 'Lose', score: clickedEmojisList.length})
    } else {
      this.setState(prevState => ({
        clickedEmojisList: [...prevState.clickedEmojisList, id],
        score: prevState.score + 1,
      }))
    }

    console.log(score)
    if (score + 1 === 12) {
      this.setState({loseOrWin: 'Won'})
    }

    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickPlayAgain = () => {
    this.setState(prevState => ({
      loseOrWin: !'Lose',
      score: 0,
      topScore:
        prevState.score > prevState.topScore
          ? prevState.score
          : prevState.topScore,
      clickedEmojisList: [],
    }))
  }

  render() {
    const {emojisList} = this.props
    const {score, topScore, clickedEmojisList, loseOrWin} = this.state
    console.log(clickedEmojisList)
    return (
      <div className="emoji-game-container">
        <NavBar score={score} topScore={topScore} loseOrWin={loseOrWin} />

        <div className="main-game-container">
          <ul type="none" className="game-container">
            {loseOrWin === 'Lose' || loseOrWin === 'Won' ? (
              <WinOrLoseCard
                score={score}
                loseOrWin={loseOrWin}
                onClickPlayAgain={this.onClickPlayAgain}
              />
            ) : (
              emojisList.map(eachEmoji => (
                <EmojiCard
                  emojiDetails={eachEmoji}
                  changeEmojis={this.shuffledEmojisList}
                  key={eachEmoji.id}
                />
              ))
            )}
          </ul>
        </div>
      </div>
    )
  }
}

export default EmojiGame
