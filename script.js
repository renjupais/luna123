const USERS={
meandhe:{password:'heandme',label:'she'},
meandshe:{password:'sheandme',label:'he'}
}

const STORAGE_KEY='lunacart_chat'
let activeUser=null

function openLogin(){
document.getElementById('loginModal').classList.remove('hidden')
}

function login(){

const u=document.getElementById('username').value.trim()
const p=document.getElementById('password').value.trim()
const error=document.getElementById('loginError')

const user=USERS[u]

if(user && user.password===p){

activeUser=user.label

document.getElementById('currentUser').textContent=activeUser
document.getElementById('storePage').classList.add('hidden')
document.getElementById('loginModal').classList.add('hidden')
document.getElementById('chatPage').classList.remove('hidden')

renderMessages()

}else{
error.textContent="Wrong login"
}

}

function logout(){

activeUser=null

document.getElementById('chatPage').classList.add('hidden')
document.getElementById('storePage').classList.remove('hidden')

}

function getMessages(){
return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')
}

function saveMessages(m){
localStorage.setItem(STORAGE_KEY,JSON.stringify(m))
}

function sendMessage(){

const input=document.getElementById('messageInput')
const text=input.value.trim()

if(!text)return

const messages=getMessages()

messages.push({
user:activeUser,
text:text,
time:new Date().toLocaleTimeString()
})

saveMessages(messages)

input.value=''

renderMessages()

}

function renderMessages(){

const container=document.getElementById('messages')
const messages=getMessages()

container.innerHTML=''

messages.forEach(m=>{

const div=document.createElement('div')

div.className='msg '+(m.user===activeUser?'mine':'other')

div.innerHTML=`<b>${m.user}</b><br>${m.text}`

container.appendChild(div)

})

}
