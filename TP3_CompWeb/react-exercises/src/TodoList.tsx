import {useState} from "react";

interface Todo{
    id: number;
    text: string;
    completed: boolean
}

function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState('');

    const completedCount = todos.filter((t) => t.completed).length;
    const totalCount=todos.length;

    const addTodo = () => {
        if (input.trim()) {
            const newTodo: Todo = {
                id: Date.now(),
                text: input,
                completed: false,
            };

            setTodos([...todos, newTodo]);
            setInput('');
        }
    };

    const toggleTodo = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ));
    };

    const removeTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div>
            <div>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Nouvelle tâche..."
                />
                <button onClick={addTodo}>Ajouter</button>
            </div>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        <span>{todo.text}</span>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        <button onClick={() => removeTodo(todo.id)}>
                            Supprimer
                        </button>

                    </li>
                ))}
            </ul>

            <p> {completedCount} / {totalCount} tâches complétées</p>
        </div>
    );
}

export default TodoList;