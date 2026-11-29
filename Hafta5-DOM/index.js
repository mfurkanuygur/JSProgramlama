// 

const yeniBaslik=document.getElementById("baslik")
yeniBaslik.innerHTML="<h1>bu bir baslıktır</h1>"
console.log(yeniBaslik.getAttribute("id"))
yeniBaslik.setAttribute("id","yenibaslık")
console.log(yeniBaslik.getAttribute("id"))


const button= document.createElement("button")
button.textContent="Tıklayınız"

document.body.append(button)


button.addEventListener("click",()=>{
    yeniBaslik.style.color="red"
})

