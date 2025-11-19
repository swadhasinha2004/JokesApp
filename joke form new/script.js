let printJoke = document.querySelector('#printJoke');
let jokeCount = document.querySelector('#jokeCount');
let getAnyJokes = document.querySelector('#getAnyJokes');
let any = document.querySelector('#any');
let customs = document.querySelector('#costum');
let Misc = document.querySelector('#Misc');
let Dark = document.querySelector('#Dark');
let Pun = document.querySelector('#Pun');
let Spooky = document.querySelector('#Spooky');
let Christmas = document.querySelector('#Christmas');
let allcheck = document.querySelectorAll('.check');
let jokeContainer = document.querySelector('#joke-container');

let category = 'Any';

function getCategory(event){
    category = event.target.value
    if(category == 'custom'){
        category = 'Programming'
        document.getElementById('select').disabled = false
    } else if(category == 'Any') {
        document.getElementById('select').disabled = true
    }
}

function getCustomCategory(event){
    category = event.target.value
}

const getJoke=async()=>{
    let URL = 'https://v2.jokeapi.dev/joke/${category}';
    let response = await fetch(URL);
    let jokeObject = await response.json();
    if(jokeObject.type == 'twopart'){
jokeContainer.innerHTML = ''
let setup = document.createElement('h1');
setup.innerText = jokeObject.setup
let delivery = document.createElement('h1');
delivery.innerText = document.createElement('h1');
delivery.innerText = jokeObject.delivery
jokeContainer.appendChild(setup)
jokeContainer.appendChild(delivery)
    } else {
        jokeContainer.innerHTML = ''
        let joke = document.createElement('h1');
        joke.innerText = jokeObject.joke
        jokeContainer.appendChild(joke)
    }
}

getAnyJokes.addEventListener('click',getJoke);

let count=0;
function imcreasecount(){
    count++;
    jokeCount.innerHTML='you have read ${count} jokes'
}

getAnyJokes.addEventListener('click', increaseCount);




