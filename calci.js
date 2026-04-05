// display ko select karo (id same hona chahiye HTML me)
let display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
    let sound = document.getElementById("clearSound");
    sound.currentTime = 0;
    sound.play();
}
function calculate(){
    try{
        display.value = eval(display.value);
    }catch(error){
        display.value = "Error";
    }
}
