// const jokeApiUrl = 'https://official-joke-api.appspot.com/random_joke';

// function getRandomJoke() {
//   fetch(jokeApiUrl)
//     .then(response => response.json())
//     .then(joke => {
//       console.log(`${joke.setup}\n${joke.punchline}`);
//     })
//   }



async function getJoke(){
  let URL='https://official-joke-api.appspot.com/random_joke'
  let response= await fetch(URL);
  console.log(response);
  let data=await response.json();
  console.log(data);
  console.log(data.setup);
  para.innerText=data.setup;
  para.innerText=data.punchline;
  console.log(data.punchline)
}
getJoke();
// using event in js file
  let para=document.querySelector('#joke');
  let button=document.querySelector(".joke-button");
  let count=document.querySelector("#advicecount");
  let counter=0;
  function incrementCounter(){
    counter++;
    count.innerHTML=`Joke Read:${counter}`
  }
  button.addEventListener('click',incrementCounter)
  button.addEventListener('click',getJoke)
  button.addEventListener('click',printonPage)


