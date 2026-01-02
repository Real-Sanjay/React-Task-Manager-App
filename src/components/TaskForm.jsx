import Tag from "./Tag";
import "./TaskForm.css";
import {useState } from "react";
function TaskForm({setTask}) {

  // State to manage form data
  const [taskData, setTaskData] = useState({
    task: "",
    status: "todo",
    tags: [],
  });

  // Function to check if a tag is selected
  const isTagSelected = (tagName) => {
    return taskData.tags.includes(tagName); // Returns true if tag is selected, false otherwise
  };

  // Function to handle tag selection/deselection
  function selectedTags(tagName) {
    setTaskData((prevData) => {
      const isTagSelected = prevData.tags.includes(tagName);
      if (isTagSelected) {
        const updatedTags = prevData.tags.filter((tags) => tags !== tagName); // Remove tag if already selected
        return { ...prevData, tags: updatedTags };
      } else {
        return { ...prevData, tags: [...prevData.tags, tagName] }; // Add tag if not selected
      }
    });
  }

  // Function to handle input changes
  const handleTaskInput = (e) => {
    const { name, value } = e.target;
    setTaskData((prevData) => {
      return { ...prevData, [name]: value };
    });
  };

  // Function to handle form submission
  const onFormSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    setTask(taskData); // Pass the new task data to parent component
    setTaskData({ task: "", status: "todo", tags: [] }); // Reset form after submission
  };

  return (
    <header className="app_header">
      <form onSubmit={onFormSubmit}>
        <input
          className="task_input"
          type="text"
          placeholder="Enter your task"
          name="task"
          onChange={handleTaskInput}
          value={taskData.task}
        />
        <div className="bottom_line">
          <div className="tasks">
            <Tag tagName="HTML" selectedTags={selectedTags} isSelected = {isTagSelected("HTML")}/>
            <Tag tagName="CSS" selectedTags={selectedTags} isSelected = {isTagSelected("CSS")} />
            <Tag tagName="JavaScript" selectedTags={selectedTags} isSelected = {isTagSelected("JavaScript")} />
            <Tag tagName="React" selectedTags={selectedTags} isSelected = {isTagSelected("React")} />
          </div>
          <div className="select_tasks">
            <select
              name="status"
              id="status"
              className="status_select"
              onChange={handleTaskInput}
              value={taskData.status}
            >
              <option>todo</option>
              <option>in-progress</option>
              <option>completed</option>
            </select>
            <button className="add_task_button">+ Add Task</button>
          </div>
        </div>
      </form>
    </header>
  );
}

export default TaskForm;
