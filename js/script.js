let input=document.querySelector(".input")
let button=document.querySelector(".btn")
let result=document.querySelector(".result")



button.addEventListener("click",()=>{
    result.innerHTML=""
    for(let i=1;i<11;i++){
       result.innerHTML+=(`${input.value} X ${i} =${input.value*i} <br>`)
    }
})