import './index.css'

const EmojiCard = props => {
  const {emojiDetails, changeEmojis} = props
  const {id, emojiName, emojiUrl} = emojiDetails

  const onClickChangeEmojis = () => {
    changeEmojis(id)
  }
  return (
    <li>
      <button
        className="emoji-card"
        type="button"
        onClick={onClickChangeEmojis}
      >
        <img src={emojiUrl} className="emoji-img" alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard
