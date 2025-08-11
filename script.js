let btn =document.querySelector("#btn")
let content= document.querySelector("#content")
let voice = document.querySelector("#voice")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="en-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day = new Date()
    let hours= day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning Utsav")
    }
    else if(hours>=12 && hours < 16){
        speak("Good Afternoon Utsav")
    }else{
        speak("Good Evening Utsav")
    }
}
window.addEventListener('load',()=>{  
    wishMe()
})
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition =new speechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText=transcript // jo bhi bolege wo click button pe likh kr aayega
   takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"  // bolte time button na dikhe
    voice.style.display="block"  // jb koi kuch bole to button ht jae or gif show ho
})
function takeCommand(message){
    btn.style.display="flex"  // bss sunte time gif aaye...uske baad ht jaae
      voice.style.display="none"
    if(message.includes("hello") || message.includes("hey")){
        speak("Hello sir, What can i help you..?")
    }
    else if(message.includes("who are you")){
        speak("I am virtual assistant, created by Utsav Muskaaan")
    }
    else if(message.includes("open youtube")){
        speak("Opening Youtube Sir..")
        window.open("https://www.youtube.com/","_blank")
    }
    else if(message.includes("open google")){
        speak("opening google sir..")
        window.open("https://www.google.com/","_blank")
    }
    else if(message.includes("open facebook")){
        speak("opening facebook sir")
        window.open("https://www.facebook.com/","_blank")
    }
    else if(message.includes("open instagram")){
        speak("opening instagram sir")
        window.open("https://www.instagram.com/",)
    }   
    else if(message.includes("open linkedln")){
        speak("opening linkedln sir")
        window.open("https://www.linkedin.com/feed/") 
    }
    else if(message.includes("open github")){
        speak("opening github sir")
        window.open("https://github.com/login","_blank")    
    }
    else if(message.includes("open srm portal")){
        speak("opening srm portal sir")
        window.open("https://sp.srmist.edu.in/","_blank")   
    }  
    else if(message.includes("open calculator")){
        speak("opening calculator sir")
        window.open("calculator://")
    }
    else if(message.includes("open whatsapp")){
        speak("opening Your Whatsapp sir")
        window.open("whatsapp://")
    }
    else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
    } 
    else if(message.includes("date")){
        let date = new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
        speak(date)
    } 

    else{
        let cleanedMessage = message.replace(/\b(shifra|shipra|sifra)\b/gi, "").trim()
        let finalText = "This is what I found regarding " + cleanedMessage
        speak(finalText)
        window.open(`https://www.google.com/search?q=${encodeURIComponent(cleanedMessage)}`, "_blank")

    }

       /* let finalText = "this is what i found regarding" + message.replace("shipra","") || message.replace("sifra", "")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("sifra","")}`,"_blank")  // koi koi na bole to ye open ho jaae
        */
    
}  //






