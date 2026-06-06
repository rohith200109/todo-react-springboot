export default function TodoList() {
    const list = [
        { id:1, task: 'Learn React', status: 'In progress', priority: 'High' },
        { id:2, task: 'Build a Todo App', status: 'Ready', priority: 'Medium' },
        { id:3, task: 'Master React Router', status: 'Next', priority: 'Low' },
    ];
    return(
        <div className="todo-list">
            <section className="list-hero">
                <div>
                    <span className="eyebrow">Today's focus</span>
                    <h1>Task List</h1>
                    <p>Three clear steps to sharpen your React practice.</p>
                </div>
                <div className="task-count">
                    <strong>{list.length}</strong>
                    <span>tasks</span>
                </div>
            </section>
            <section className="task-panel" aria-label="Todo list">
                <div className="task-row task-row-heading">
                    <span>ID</span>
                    <span>Task</span>
                    <span>Status</span>
                    <span>Priority</span>
                </div>
                {
                    list.map( item =>(
                        <article className="task-row" key={item.id}>
                            <span className="task-id">{item.id}</span>
                            <strong>{item.task}</strong>
                            <span className="status-badge">{item.status}</span>
                            <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>{item.priority}</span>
                        </article>
                    ))
                }
            </section>
        </div>
    );
}
