let darkMode = localStorage.getItem('darkMode')

const themeSwitch =document.querySelector(".toggle")


const enableDarkmode = ()=>{
document.body.classList.add("darkMode")
localStorage.setItem("darkMode","active")

}
const disableDarkmode = ()=>{
document.body.classList.remove("darkMode")
localStorage.setItem("darkMode","notactive")


}

if (darkMode === "active") enableDarkmode()


themeSwitch.addEventListener("click",()=>{

darkMode = localStorage.getItem("darkMode")

if(darkMode === "notactive"){enableDarkmode()}


else{

disableDarkmode()


}

})


