// function darktheme() {
//     let changetheme = document.getElementById("button");
//     if ( changetheme.innerText ===  "dark theme 🌙") {
        
//         document.getElementById("button").innerText = "light theme 🌞"
//      document.body.style.backgroundColor = "black";
//     document.body.style.color = "white";
    
    
// }
// else{
//         document.getElementById("button").innerText = "dark theme 🌙"
//         document.body.style.backgroundColor = "white";
//         document.body.style.backgroundColor.button = "blue";
//         document.body.style.color = "black";
//     }
// };

 let task_list =  [];

function push_task() {
    let input = document.getElementById('add_task').value;
     task_list.push(input);
     
     document.getElementById('add_task').value = "";


   let list =  task_list[task_list.length - 1];

   let li = document.createElement('li');
   let listing = document.querySelector('ul').appendChild(li);

   let button = document.createElement('button');
   button.innerText = '🗑️';

   let line = document.createElement('hr');
   
   
   
   listing.innerText = list ;
   
   let button1 = li.appendChild(button);
   button1.addEventListener('click', dlt)
   let line1 = li.appendChild(line);
    
    
};




console.log(task_list);


function dlt(event) {
   let parentli =  event.target.parentElement.remove()

   task_list[parentli]

   
console.log( task_list.parentli);


}


