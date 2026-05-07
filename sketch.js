const cases = document.querySelector(".case");
const button = document.getElementById("btn");
function createGrid (size){
    cases.innerHTML = "";
    for (let i = 0;i < size; i++){
        const vertical = document.createElement("div");
        vertical.classList.add("vert");
        cases.appendChild(vertical); 

        for (let j=0; j < size; j++){
            const sqr =document.createElement("div");
             sqr.classList.add("sqr");
             sqr.addEventListener("mouseover",() => {
                const randomColor = Math.floor(
                    Math.random() * 16777215).toString(16);
                sqr.style.backgroundColor = "#" + randomColor;
             })
             vertical.appendChild(sqr);
        }
    }
}
createGrid(16);



button.addEventListener("click",(btn) => {
   let numSqr = prompt("Enter number of squares to be created (max =1 00)");
   let num = parseInt(numSqr);
   if(num > 100 || isNaN(num) || num < 1){
    alert("please enter a valid number between 1-100")
}else{
    createGrid(num);
}
})




