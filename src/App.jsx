import { useState, useEffect } from 'react'

function App() {

  const [tasks, setTasks] = useState(() => {

    const saved = localStorage.getItem('tasks')

    return saved
      ? JSON.parse(saved)
      : []

  })

  const [title, setTitle] = useState('')

  const [filter, setFilter] = useState('all')

  useEffect(() => {

    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    )

  }, [tasks])

  function addTask(e) {

    e.preventDefault()

    if (!title.trim()) return

    const newTask = {

      id: Date.now(),

      title,

      completed: false

    }

    setTasks([
      newTask,
      ...tasks
    ])

    setTitle('')

  }

  function deleteTask(id) {

    setTasks(
      tasks.filter(
        task => task.id !== id
      )
    )

  }

  function toggleTask(id) {

    setTasks(

      tasks.map(task =>

        task.id === id

          ? {
              ...task,
              completed: !task.completed
            }

          : task

      )

    )

  }

  const filteredTasks = tasks.filter(task => {

    if (filter === 'completed') {

      return task.completed

    }

    if (filter === 'pending') {

      return !task.completed

    }

    return true

  })

  return (

    <div className="min-h-screen p-8">

      <div className="max-w-3xl mx-auto">

        <header className="mb-8">

          <h1 className="text-5xl font-bold">
            React Task Manager
          </h1>

          <p className="text-slate-400 mt-2">
            Productivity Dashboard
          </p>

        </header>

        <form
          onSubmit={addTask}
          className="bg-slate-800 p-6 rounded-2xl mb-6"
        >

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="New task..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="flex-1 p-4 rounded-xl bg-slate-900"
            />

            <button
              className="bg-blue-500 px-6 rounded-xl"
            >
              Add
            </button>

          </div>

        </form>

        <div className="flex gap-4 mb-6">

          <button
            onClick={() => setFilter('all')}
            className="bg-slate-700 px-4 py-2 rounded-xl"
          >
            All
          </button>

          <button
            onClick={() => setFilter('pending')}
            className="bg-slate-700 px-4 py-2 rounded-xl"
          >
            Pending
          </button>

          <button
            onClick={() => setFilter('completed')}
            className="bg-slate-700 px-4 py-2 rounded-xl"
          >
            Completed
          </button>

        </div>

        <div className="space-y-4">

          {

            filteredTasks.length === 0

            ?

            (

              <div className="bg-slate-800 p-6 rounded-2xl">

                No tasks found

              </div>

            )

            :

            (

              filteredTasks.map(task => (

                <div
                  key={task.id}
                  className="bg-slate-800 p-6 rounded-2xl flex justify-between items-center"
                >

                  <div>

                    <h3
                      className={`
                        text-xl
                        ${task.completed
                          ? 'line-through text-slate-500'
                          : ''
                        }
                      `}
                    >

                      {task.title}

                    </h3>

                  </div>

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        toggleTask(task.id)
                      }
                      className="bg-green-600 px-4 py-2 rounded-xl"
                    >

                      {
                        task.completed
                          ? 'Undo'
                          : 'Done'
                      }

                    </button>

                    <button
                      onClick={() =>
                        deleteTask(task.id)
                      }
                      className="bg-red-600 px-4 py-2 rounded-xl"
                    >

                      Delete

                    </button>

                  </div>

                </div>

              ))

            )

          }

        </div>

      </div>

    </div>

  )

}

export default App