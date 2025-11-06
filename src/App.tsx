import './App.css'
import UserList from './pages/userList'

function App() {

  return (
    <div className=''>
      <nav aria-label="Global" className="flex text-white items-center bg-slate-950 justify-between p-4 lg:px-8">
        <div className=''>
          <h3 className='text-xl font-bold'>LifeMine Technologies</h3>
        </div>
      </nav>
      <UserList />
    </div>
  )
}

export default App
