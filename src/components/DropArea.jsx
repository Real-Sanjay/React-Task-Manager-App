import {useState} from 'react'
import './DropArea.css'
const DropArea = ({onDrop}) => {
const [showCard, setshowCard] = useState(false);
  return (
    <section className={showCard ? "drop_area" : "drop_area_hide"} onDragEnter={() => setshowCard(true)} onDragLeave={() => setshowCard(false)} onDrop={() => {onDrop(); setshowCard(false);} } onDragOver={(e) => e.preventDefault()}>
       Drop here
    </section>
  )
}

export default DropArea