import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './Counter.tsx'
import Counter from "./Counter.tsx";
import TodoList from "./TodoList.tsx";
import ContactForm from "./ContactForm.tsx";

function App() {

  return (
    <>
        <div>
            <a href="https://vite.dev" target="_blank">
                <img src={viteLogo} className="logo" alt="Vite logo" />
            </a>
            <a href="https://react.dev" target="_blank">
                <img src={reactLogo} className="logo react" alt="React logo" />
            </a>
        </div>
        <div>
            <h1>Exercice 1</h1>
            <Counter></Counter>
        </div>
        <div>
            <h1>Exercice 2</h1>
            <TodoList></TodoList>
        </div>
        <div>
            <h1>Exercice 3</h1>
            <ContactForm></ContactForm>
        </div>



    </>
  )
}

export default App
