function sendMessage(){
    let message=document.getElementById("message").value.toLowerCase();
    if(!message){
        alert("Please type a message!");
        return
    }
    document.getElementById("show").innerHTML+=`
    <p style="color:white;"><b style="color:aqua;">You: </b>${message}</p>`;
    let bot="";
    if(message=="hello"){
        bot+="Hi! How can I help you?";
    }else if(message=="what is your name?"){
        bot+="Iam a basic AI chatbot";
    }else if(message=="bye"){
        bot+="Goodbye! Have a nice day."
    }else{
        bot+="Sorry! I don't understand."
    }
    document.getElementById("show").innerHTML+=`
    <p style="color:white;"><b style="color:aqua;">Bot: </b>${bot}</p>`;
    document.getElementById("message").value="";
}