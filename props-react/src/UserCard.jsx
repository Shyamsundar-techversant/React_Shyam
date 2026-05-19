// By destructuring
function UserCard(props){
    props.name = "test" 
    return <div>{props.name} , {props.age}</div> 
}
export default UserCard;

// UserCard.jsx:3 Uncaught TypeError: Cannot assign to read only property 'name' of object '#<Object>'