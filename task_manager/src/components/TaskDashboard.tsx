import { Link } from "react-router-dom";
import { useTasks } from "../context/useTasks";
import { Col } from "react-bootstrap";
import PageLayout from "./PageLayout";

const TaskDashboard = () => {
  // ✅ Get tasks and deleteTask from context
  const { tasks, deleteTask } = useTasks();

  return (
    <PageLayout>
      <Col>
        <h2 className='mt-3'>Task Dashboard</h2>
        <p>Total tasks: {tasks.length}</p>

        <ul className="w-100 d-block border">
          {tasks.map((task) => (
            <li key={task.id}>
              <strong className="p-4">{task.title}</strong>
              <Link className="p-4" to={`/task/${task.id}`}>
                View
              </Link>
              <Link className="p-4" to={`/edit/${task.id}`}>
                Edit
              </Link>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>

        <Link to="/create">Create New Task</Link>
      </Col>
    </PageLayout>
  );
};

export default TaskDashboard;
