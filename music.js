// To use your own song, replace assets/audio/music.mp3 (keep the same name).
const song=new Audio('assets/audio/music.mp3');song.loop=true;song.volume=.45;
const toggle=document.body.appendChild(Object.assign(document.createElement('button'),{id:'music',type:'button',hidden:true}));
const label=()=>{toggle.textContent=song.paused?'🔇':'🎵';toggle.setAttribute('aria-label',song.paused?'संगीत सुरू करा':'संगीत बंद करा')};
song.onplay=song.onpause=label;
const play=()=>song.play().catch(label);
document.getElementById('open').addEventListener('click',()=>{toggle.hidden=false;label();play()});
toggle.onclick=()=>song.paused?play():song.pause();
// pause when the visitor switches apps (for example to call or WhatsApp)
let resume=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=!song.paused;song.pause()}else if(resume)play()});
