let signupform = document.getElementById("signupform");
if (signupform) {
    signupform.addEventListener("submit", function(event) {
        event.preventDefault();
        
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let pass = document.getElementById("pass").value;

        let pattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[@#$%&])(?=.*\d).{8,}$/;
        
        if (name == "" || email == "" || pass == "") {
            alert("All fields must be filled");
            return;
        }
        
        if (!pattern.test(pass)) {
            alert("Password must contain at least one capital letter, small letter, one digit, one special char @#$%& and minimum 8 chars");
            return;
        }

        let user = { name: name, email: email, pass: pass };
        localStorage.setItem("user", JSON.stringify(user));
        alert("Signed up successfully");
        window.location.href = "login.html";
        
        // Optional: redirect after signup
        // window.location.href = "login.html";
    }); // <-- This closes addEventListener
}

let loginform = document.getElementById("loginform");
if (loginform) {
    loginform.addEventListener("submit", function(event) {
        event.preventDefault();
        
        let email = document.getElementById("email").value;
        let pass = document.getElementById("pass").value;
        
        let user = JSON.parse(localStorage.getItem("user"));
        
        if (!user) {
            alert("No user found. Please sign up first");
            return;
        }
        
        if (email == user.email && pass == user.pass) {
            alert("Login successfully");

            localStorage.setItem("isloggedin","true");
            window.location.href = "index.html";

        } else {
            alert("Invalid email or password");
        }
    });
}

let heading=document.getElementById("welcomemessage");
if(heading){
    let user=JSON.parse(localStorage.getItem("user"));
    let isloggedin=JSON.parse(localStorage.getItem("isloggedin"));
   

    if(user&&isloggedin){
        heading.innerHTML="Hello   "  +   user.name + "!";
    }
}

let currentpage=window.location.pathname;
if(currentpage.includes("task.html")){
    let loginstatus=JSON.parse(localStorage.getItem("isloggedin"));

    if(!loginstatus){
        alert("please log in first")
        window.location.href="login.html"
    }
}

let logoutbutton=document.getElementById("logoutbtn");
if(logoutbutton){
    logoutbutton.addEventListener("click",function(){
        localStorage.removeItem("isloggedin");
        alert("loggedout successfully")
        window.location.href="index.html";
    });
}

let signuplink=document.getElementById("signuplink");
let loginlink=document.getElementById("loginlink");
let logoutbtn=document.getElementById("logoutbtn");

let loginstatus=localStorage.getItem("isloggedin");
if(loginstatus=="true"){
    if(signuplink){
        signuplink.style.display="none";
    }

    if(loginlink){
        loginlink.style.display="none";

    }
}
else{
    if(logoutbtn){
        logoutbtn.style.display="none";

    }
}

let addbutton = document.getElementById("addtaskbtn")

if(addbutton){
    addbutton.addEventListener("click", function(){
        let task=document.getElementById("taskinput").value;
        if(task ==""){
            alert("Enter the task first");
            return ;
        };
        let taskarray=JSON.parse(localStorage.getItem("tasks"))|| [];
        taskarray.push(task);
        localStorage.setItem("tasks", JSON.stringify(taskarray));
        taskinput.value = "";  
        showtasks();
    })
}

function showtasks(){
    let tasklist = document.getElementById("tasklist");
    if(! tasklist){
        return ;
    }
    tasklist.innerHTML="";
    let taskarray = JSON.parse(localStorage.getItem("tasks")) || [];

    for(let i=0; i<taskarray.length; i++){
        tasklist.innerHTML += `
        <tr>
        <td>${taskarray[i]}</td>
        <td>
        <button onclick="deletetask(${i})">DELETE</button>
        </td>
        </tr>
        `;
    }
}
    function deletetask(index){
        let taskarray=JSON.parse(localStorage.getItem("tasks"));
        taskarray.splice(index,1);
        localStorage.setItem("tasks",JSON.stringify(taskarray));
        showtasks();


    



}