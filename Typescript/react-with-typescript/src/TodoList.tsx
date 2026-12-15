import React from 'react'
interface todo {
    task: string,
    isCompleted: boolean
}
interface todoList {
    tasks: todo[]
}
function TodoList({ tasks }: todoList) {
    return (
        <div>
            {
                tasks.map((task) =>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <h1>{task.task}</h1>
                        <p>{task.isCompleted ? 'Done' : 'Not Done'}</p>
                    </div>
                )
            }
        </div>
    )
}

export default TodoList