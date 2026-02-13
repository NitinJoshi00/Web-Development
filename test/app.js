// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", dataId);
//             resolve("Promise is Resolved")
//         }, 2000)
//     })
// }

// getData(1).then(()=>{
//     return getData(2)
// }).then((res)=>{
//     console.log(res)
// })

const url = "https://dog.ceo/api/breeds/image/random";
const changeImg = document.querySelector("body");

(async () => {
    let response = await fetch(url);
    let jsonData = await response.json();
    let img = jsonData.message;
    changeImg.innerHTML = `<img class="dog" src="${img}" alt="dog image">`



})();
