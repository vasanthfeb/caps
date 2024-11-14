import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";

import { getDatabase , ref , push , onValue , remove , set } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";




const appsetings={
    databaseURL:"https://curd-19c1f-default-rtdb.firebaseio.com/"
}



const app=initializeApp(appsetings);
const database=getDatabase(app);
const user_list_db=ref(database,"users");



const id_el =document.querySelector("#id");
const name_el =document.querySelector("#name");
const age_el =document.querySelector("#age");
const city_el =document.querySelector("#city");
const form_el =document.querySelector("#form");
const tbl_body_el =document.querySelector("#tbl_body");



form_el.addEventListener("submit" , function(e){
    e.preventDefault();
    if(name_el.value || age_el.value || city_el.value){
        return;

    {
        const new_user={
            name:name_el.value,
            age:age_el.value,
            city:city_el.value,
        }
    };
    push(user_list_db , new_user)
}});
