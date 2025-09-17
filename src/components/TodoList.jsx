import React from 'react'
import TodoItem from './TodoItem'

const TodoList = ({ todos, onToggleTodo, onDeleteTodo }) => {
    return (
        <div>
            <ul className="divide-y divide-gray-200">
                {todos.map(todo => (
                    <TodoItem key={todo.id} todo={todo} onToggle={() => onToggleTodo(todo.id)} onDelete={() => onDeleteTodo(todo.id)} />
                ))}
            </ul>
        </div>
    )
}

export default TodoList
