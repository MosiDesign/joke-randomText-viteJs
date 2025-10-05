import './style.css'

let randomEl = document.getElementById("randomtext");
let btnJoke = document.getElementById("getjoke")


btnJoke.addEventListener("click", async () => {
    let response = await fetch("https://v2.jokeapi.dev/joke/Any",{
        method: "GET",
    });

    const data = await response.json();
    
    if(data.setup){
        randomEl.innerHTML = data.setup;
    }else{
        randomEl.innerHTML = data.joke;
    }
})