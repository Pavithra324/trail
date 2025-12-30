// fetch('http://api.github.com/users')
// .then(response => response.json())
//   .then(data => {
//     console.log(data);
//     return fetch('https://api.github.com/users'); // Return a new promise
//   })
//   .then(response => response.json())
//   .then(otherData => {
//     console.log(otherData);
//   })
//   .catch(error => {
//     console.error('Error:', error);
//   });
let users=fetch('https:/api.github.com/users')
users.then(data=>data.json())
.then(data=>data.map(names=>console.log(names.login)).catch(error=>console.log(error))
);