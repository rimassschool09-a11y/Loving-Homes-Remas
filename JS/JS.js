function zoomout(){ 

    document.body.style.zoom='80%'; 
    
    } 
    
     
    
    function zoomin(){ 
    
        document.body.style.zoom='140%'; 
    
    } 



function speak() {

const speech = new SpeechSynthesisUtterance();
const thetext = document.getElementById("maintext").innerText;
speech.text = thetext;
speech.lang = "ar-SA";   
speech.rate = 1;         
speech.pitch = 1;        
window.speechSynthesis.speak(speech);
}

function stopSpeaking() {
    window.speechSynthesis.cancel();
}

 





function updateDateTime() {
    const now = new Date();
    const datetime = now.toLocaleString();
    document.getElementById("datetime").textContent = datetime;
}

setInterval(updateDateTime, 1000);
updateDateTime();


function checkForm(){

var email = document.getElementById("userEmail").value;
var message = document.getElementById("userMsg").value;
var phone = document.getElementById("userTel").value;

if(email=="" || message=="" || phone.length<10){
alert("يرجى تعبئة جميع الحقول بشكل صحيح");
return false;

}

else{

alert("شكراً لك! تم إرسال رسالتك بنجاح.");
document.getElementById("contactForm").reset();
return false;
}

}




    
     

    