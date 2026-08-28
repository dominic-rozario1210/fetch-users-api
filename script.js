const data = fetch("https://jsonplaceholder.typicode.com/users");

 //1) using .then() and .catch()

data
  .then(response => response.json()) // convert response to JSON
  .then(data => console.log(data))  // console user data
  .catch(error => console.log(error)); // handle error

 // 2) using async/await

async function fetchUsers(){
    try{
        const response = await data;  // make http request

        const users = await  response.json();  // convert response to JSON

        console.log("Users using Async/await:",users);  //console users
    }
    catch(error){
        console.log("Error fetching users"); // handle errors
        
    }
}
fetchUsers();

