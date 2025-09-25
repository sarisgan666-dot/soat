// localStorage methodlar

//1. setitem => localstoragega malumot saqlaydi 
//2.getitem =>
//3.removeitem =>
//4.clear =>

  // let ismi ="zuhriddin"

  // localStorage.setItem("ism", ismi)
  // localStorage.setItem("age", 23)

  // localStorage.removeItem("hobby")
  // localStorage.removeItem("age")
  // JSON.stringify => localStorage malumotlarni string tipida saqlash uchun 
  // JSON.parse => localStoragedan malumotlarni string tipidan javascriptga qaytarish
   
  // let ismlar = ["JAhongir", "shodiyor", "Azizbek","Abdullo","Abrorbek"]

  // localStorage.setItem("names", JSON.stringify(ismlar))
  // let users = JSON.parse(localStorage.getItem("names"))
  // console.log(users);
  

  // let meva = {
  //   name: "olma",
  //   color: "qizil",
  //   weight: 150
  // }

  // localStorage.setItem("meva", JSON.stringify(meva))
  // let mevalar = JSON.parse(localStorage.getItem("meva"))
  // console.log(mevalar);

  let h1 = document.querySelector("h1")
  let seconds =0 
  let minutes =0
  let hours =0         

  function updateClock(){
    seconds++
    if(seconds == 60){
      minutes++
      seconds = 0
    }
    if(minutes == 60){
      hours++
      minutes = 0
      }
      if(hours == 24){
        hours = 0
      }
      
    
    let result = hours.toString().padStart(2,"0") + ":" + minutes.toString().padStart(2,"0") + ":" + seconds.toString().padStart(2,"0")
    h1.innerHTML = result
}
updateClock()

setInterval(updateClock, 1000)
