const API = "https://official-joke-api.appspot.com/random_joke"
const CAT_API = "https://catfact.ninja/fact"

// async function randomJoke() {
//     try {
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke")
//         const data = await res.json()
//         console.log(data.punchline)
//         console.log(data.type.toUpperCase())
//         let punchline_length = data.punchline.length
//         let setup_length = data.setup.length
//         console.log(`setup: ${setup_length} characters, punchline: ${punchline_length} charcters`)

//     } catch (err) {
//         console.log("failed to load joke")
//     }
// }
// randomJoke()

// q4

// async function randomJoke() {
//     try{
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke")
//         const data = await res.json()
//         let joke = data.punchline
//         if(joke.includes("?")){
//             console.log("Punchline contains a question")
//         }
//         else{
//             console.log("No question")
//         }
//     }catch(err){
//         console.log("error")
//     }

// }
// randomJoke()



// q5
// async function combineStr() {
//     try {
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke")
//         const data = await res.json()
//         let combine = `${data.setup} ${data.punchline}`
//         console.log(combine)

//     } catch (err) {
//         console.log(err)
//     }
// }

// combineStr()


// q6

// async function dadJoke() {
//     try {
//         const res = await fetch(API)
//         const data = await res.json()
//         if (data.punchline.includes("dad")) {
//             console.log("Dad joke detected")
//         }
//         else {
//             console.log("not a dad joke")
//         }
//     } catch (err) {
//         console.log(err)
//     }
// }



// dadJoke()


// q7
// async function jokeField(){
//     const res = await fetch(API)
//     const data = await res.json()
//     let jokeObj = {ID: data.id,
//         setup: data.setup,
//         punchline: data.punchline
//     }
//     console.log(jokeObj)
// }



// jokeField()



// q8
// async function limitSetup(){
//     const res = await fetch (API)
//     const data = await res.json()
//     let setup = data.setup.slice(0,19)
//     console.log(setup, data.setup)
// }



// limitSetup()



// q9
async function reverseText(){
    const res = await fetch (API)
    const data = await res.json()
    let joke  = data.punchline
    let revJoke = joke.split("").reverse().join("")
    console.log(revJoke)
}
// reverseText()


let name = "moshe cohen"
let a = name.split(" ")
a.reverse()
let b = a.join(" ")

console.log(b);




// q11

// async function jokeAndFact(){
//     try{
//     let fact = await fetch(CAT_API)
//     let joke = await fetch (API)
//     let data_fact = await fact.json()
//     let data_joke = await joke.json()
//     console.log(`---JOKE---
//         setup: ${data_joke.setup}
//         punchline: ${data_joke.punchline}
// ----cat fact----
//         fact: ${data_fact.fact}`)
//     }
//     catch(err){
//         console.log(err)
//     }

// }

// jokeAndFact()



// q12

// async function threeJokes(){
//     const [joke1, joke2, joke3] = await Promise.all([
//         fetch(API).then(joke=> joke.json()),
//         fetch(API).then(joke=> joke.json()),
//         fetch(API).then(joke=> joke.json())
//     ])

//     console.log(joke1.punchline)
//     console.log(joke2.punchline)
//     console.log(joke3.punchline)
// }


// threeJokes()

















// async function getFact() {
//     try {
//         const res = await fetch("https://catfact.ninja/fact")
//         const data = await res.json()
//         console.log(data.fact)

//     } catch (err) {
//         console.log(err)
//     }
// }


// getFact()