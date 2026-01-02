import "./TaskColumn.css";
import TaskCard from "./TaskCard";
import DropArea from "./DropArea";
import React from "react";
const TaskColumn = ({
  tagTitle,
  icon,
  tasks,
  handleDeleteTask,
  currentActiveCard,
  status,
  onDrop,
  onDragStart,
}) => {
  return (
          <section className="task_section">
        <h2 className="task_section_heading">
          <img className="task_section_icon" src={icon} alt="todo"></img>
          {tagTitle}
        </h2>
        <DropArea onDrop={() => onDrop(status, 0)}></DropArea>
        {(() => {
          const filtered = tasks.filter((t) => t.status === status);
          return filtered.map((task, groupIndex) => {
            const globalIndex = tasks.indexOf(task);
            return (
              <React.Fragment key={globalIndex !== -1 ? globalIndex : groupIndex}>
                <TaskCard
                  task={task}
                  groupIndex={groupIndex}
                  globalIndex={globalIndex}
                  handleDeleteTask={handleDeleteTask}
                  currentActiveCard={currentActiveCard}
                  onDragStart={onDragStart}
                />
                <DropArea onDrop={() => onDrop(status, groupIndex + 1)}></DropArea>
              </React.Fragment>
            );
          });
        })()}
      </section>
  );
};

export default TaskColumn;
