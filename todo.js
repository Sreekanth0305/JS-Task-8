let input = document.querySelector("input")
let button = document.querySelector("button")
let ol = document.querySelector("ol")

button.addEventListener("click",()=>{
  let ipval = input.value

  let li = document.createElement("li")

  li.textContent = ipval

  li.style.fontSize = "25px"

  li.setAttribute("class","active")

  ol.append(li)

  li.addEventListener("click",()=>{
    li.remove()
  })

  input.value = ""


})

