let input = document.querySelector("input");
let error = document.querySelector(".error");
let message = document.querySelector(".input p");
let form = document.querySelector(".input");

form.addEventListener("submit" ,(e)=>{
    e.preventDefault();
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let value= input.value.trim();

    if (value === ""){
        error.classList.remove("hide");
        message.classList.remove("hide");
        input.classList.add("red");
    }else if (!pattern.test(value)){
        error.classList.remove("hide");
        message.classList.remove("hide");
        input.classList.add("red");

    }else{
        error.classList.add("hide");
        message.classList.add("hide");
        input.classList.remove("red");

    }
})