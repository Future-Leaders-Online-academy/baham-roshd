const darkBtn = document.getElementById("darkModeBtn");


if(darkBtn){

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");


if(document.body.classList.contains("dark")){

darkBtn.innerHTML="☀️";

localStorage.setItem("theme","dark");

}

else{

darkBtn.innerHTML="🌙";

localStorage.setItem("theme","light");

}

});

}



// فعال شدن خودکار در همه صفحات

if(localStorage.getItem("theme") === "dark"){

document.body.classList.add("dark");


if(darkBtn){

darkBtn.innerHTML="☀️";

}

}