import './App.css';
import UserCard from './UserCard'
function App() {
  const users = [
    {name : "shyam" , age : "25"},
    {name : "krishna", age : "23"}
  ]
  return (
    <>
      {
        users.map((user,index) => {
          return  <UserCard name = {user.name} age = {user.age} key={index}></UserCard>
        })
      }
    </>
  )
}

export default App
