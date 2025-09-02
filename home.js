"use strict";
const btn=document.querySelectorAll("#accordion button")
const p=document.querySelectorAll("#accordion p")
for(let i=0;i<btn.length;i++){

    btn[i].addEventListener("click",function(){
        for (let j=0;j<p.length; j++){
            p[j].classList.remove("active")
        }
this.nextElementSibling.classlist.add("active")
    })
}