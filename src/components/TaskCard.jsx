import './TaskCard.css';
import Tag from './Tag';
import deleteicon from '../assets/delete.png';
const TaskCard = ({ task, handleDeleteTask, groupIndex, globalIndex, currentActiveCard, onDragStart }) => {
  return (
    <article
      className="task_card"
      draggable="true"
      onDragStart={() => { if (onDragStart) onDragStart(globalIndex); if (currentActiveCard) currentActiveCard(groupIndex + 1); }} // Notify parent of drag start and set active card
      onDragEnd={() => { if (currentActiveCard) currentActiveCard(null); if (onDragStart) onDragStart(null); }} // Reset active card and dragged index on drag end
    >
      <p>{task.task}</p>
      <div className="task_card_bottom_line">
        {Array.isArray(task.tags) &&
          task.tags.map((tag, ind) => {
            return <Tag key={ind} tagName={tag} isSelected={true} />;
          })}
        <div onClick={() => handleDeleteTask(globalIndex)} className="task_card_image_container">
          <img className="delete_icon" src={deleteicon} alt="delete" />
        </div>
      </div>
    </article>
  );
};

export default TaskCard