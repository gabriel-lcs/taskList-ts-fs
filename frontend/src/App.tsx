import { useEffect, useState } from 'react'
import Input from './components/Input'
import TaskList from './components/TaskList'
import type { Task } from './types/tasks'

function App() {

  const [tasks, setTasks] = useState<Task[]>([])
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('task-list-theme')

    if (savedTheme) {
      return savedTheme === 'dark'
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const theme = darkMode ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('task-list-theme', theme)
  }, [darkMode])

  useEffect(() => {
    async function get() {
      try {
        const res = await fetch("http://localhost:8080/tasks");
        const data = await res.json();
  
        if(!res.ok){
          console.log(data);
          return;
        }

        setTasks(data);
      } catch (error) {
            console.log(error)
      }
    }
    get();
  }, [])

  function addTask(task: Task){
    setTasks(atual => [...atual, task]);
  }

  function deleteTask(id: string){
    setTasks(atual => atual.filter((task) => task.id !== id));
  }

  function updateTask(task: Task){
    setTasks(atual => atual.map(t => t.id === task.id ? task : t))
  }
    
  return (
    <>
      <div className='flex items-center w-full justify-center flex-col'>
        <header className='relative flex items-center justify-center p-6 '>
          <h1 className='text-2xl font-semibold'>Minhas tarefas</h1>
          <button
            type='button'
            className='theme-toggle absolute ml-150 border rounded-lg p-2 shadow-sm cursor-pointer'
            aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-pressed={darkMode}
            title={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
            onClick={() => setDarkMode((atual) => !atual)}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>
        <Input newInput={addTask}/>
        <TaskList atualizar={updateTask} deletar={deleteTask} tasks={tasks}/>
      </div>
    </>
  )
}

export default App
