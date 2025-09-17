import React from 'react'

const TodoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <div>
            <li className="flex items-center justify-between p-2 border-b">
                <div className={`${todo.completed ? "line-through text-gray-300" : ""} flex justify-center gap-2 items-center`}>
                    <input type="checkbox" checked={todo.completed} onChange={onToggle} className="h-4 w-4 text-blue-500" />
                    {todo.text}
                </div>

                <button onClick={onDelete} className='text-red-500 hover:text-red-700 tansition'>Delete</button>
            </li>
        </div>
    )
}

export default TodoItem
