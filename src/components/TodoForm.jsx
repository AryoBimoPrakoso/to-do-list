import React, { useState } from 'react'

const TodoForm = ({ onAddTodo }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAddTodo(text);
            setText('');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className='flex gap-2 mb-4'>
                <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter a new task' className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <button type='submit' className='text-xl text-white bg-[#121212] font-semibold text-center py-2 px-4 rounded-md'>Add task</button>
            </form>

        </div>
    );
}

export default TodoForm;
