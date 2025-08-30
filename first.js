const url="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apiid="8330e6d6bdd3f3ba6c4cb85ffc4a26df";
const srch=document.querySelector("#search");
const btn=document.querySelector("#logo");
const icon=document.querySelector("waether")
async function checkweather(city){
    const response=await fetch(url+city+`&appid=${apiid}`);
    var data= await response.json();
    console.log(data);
    document.querySelector("#temp").innerHTML=data.main.temp+"°C";
    document.querySelector("#humid").innerHTML=data.main.humidity+"%";
    document.querySelector("#wind").innerHTML=data.wind.speed+"kmph";
}
btn.addEventListener("click",()=>{
    console.log("Button clicked");
    checkweather(srch.value);
});
