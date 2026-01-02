import './Tag.css'
 const Tag = ({tagName, selectedTags, isSelected}) => {
  const tagStyle = {
    HTML: { backgroundColor: "#E44D26", color: "white" },
    CSS: { backgroundColor: "#264DE4", color: "white" },
    JavaScript: { backgroundColor: "#F0DB4F", color: "black" },
    React: { backgroundColor: "#61DBFB", color: "black" },
    Default: { backgroundColor: "lightgray", color: "black" },
  }
  return (
    <button type='button' className="tag" onClick={() => selectedTags(tagName)} style={ isSelected ? tagStyle[tagName] : tagStyle.Default}>{tagName}</button>
  )
}

export default Tag