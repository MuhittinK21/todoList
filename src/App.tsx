import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TodoList from "./todoList"
import ListManagement from "./listManagement"

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListManagement/>} />
        <Route path="/home/" element={<ListManagement />} />
        <Route path="/todo/:id" element={<TodoList />} />
      </Routes>
    </Router>
  )
}

export default App
