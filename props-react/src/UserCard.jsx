// By destructuring
function UserCard({name,age}){
    name = "test"
    return <div>{name} , {age}</div> 
}
export default UserCard;

// React destructures the props and creates local copies of name and age inside the function. They are just regular JavaScript variables at this point.
// We are just reassigning a local variable — which is perfectly valid JavaScript. It does NOT affect the original prop or the parent component

// What React basically does behind the scenes
function UserCard(props) {
  let name = props.name;  // local copy
  let age = props.age;    // local copy

  name = "test";  // just changing the local copy, totally fine
  return <div>{name}, {age}</div>;
}