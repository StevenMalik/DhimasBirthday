// DhimasBirthday — personalize the CONFIG below. All paths are relative for GitHub Pages.
const CONFIG = {
  birthday: "2026-12-02T00:00:00",
  letter: `Happy Birthday Ida Bagus Dhimas! ✨

I hope this new chapter brings you peace, beautiful surprises, and the courage to follow every dream you hold close to your heart.

I hope good things will always find their way to you. I hope you stay healthy, happy, and successful in everything you do.

Thank you for continuing to grow, even when life has been difficult. I know it has not always been easy, but I am proud of you for making it this far.

I hope you get to win in life, in all the little things and the big things you are working so hard for. I hope all your dreams slowly come true, and that you find happiness in places you never expected.

More than anything, I hope I get to see you happy again and again. I hope you smile more, worry less, and that life becomes a little kinder to you from here on.

Thank you for being you, Dhimas. You make ordinary days feel a little more special, and I hope today reminds you how loved and appreciated you are.

Even in a universe full of stars, you will always be one of my brightest.
Even the moon has scars, yet it still lights up the darkness.

Love X ♡`,
  secretCode: "0212",
  secretMessage: `If the universe ever feels too big, remember that you never have to face it all at once.
Just like the Moon, we go through different phases in order to be full again.

You are allowed to rest, to begin again, and to be loved exactly as you are. I am quietly cheering for you, always.

Love X ♡`,
  photos: [
    { src: "assets/photos/photo-01.jpeg", caption: "A little piece of us" },
    { src: "assets/photos/photo-02.jpeg", caption: "Somewhere in time" },
    { src: "assets/photos/photo-03.jpeg", caption: "The golden hour" },
    { src: "assets/photos/photo-04.jpeg", caption: "Our quiet universe" },
    { src: "assets/photos/photo-05.jpeg", caption: "A moment to keep" },
    { src: "assets/photos/photo-06.jpeg", caption: "You, in every orbit" },
    { src: "assets/photos/photo-07.jpeg", caption: "Little things matter" },
    { src: "assets/photos/photo-08.jpeg", caption: "Under the same moon" },
    { src: "assets/photos/photo-09.jpeg", caption: "Always a bright star" }
  ],
  songs: [
    { title: "Moonlit Orbit", artist: "Original ambient · Track 01", src: "assets/music/song-1.mp3" },
    { title: "Soft Stardust", artist: "Original ambient · Track 02", src: "assets/music/song-2.mp3" },
    { title: "Home Among Stars", artist: "Original ambient · Track 03", src: "assets/music/song-3.mp3" }
  ]
};
const $ = id => document.getElementById(id);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Loading + intro
window.addEventListener("load", () => setTimeout(() => $("loader").classList.add("done"), 450));
$("enterBtn").addEventListener("click", () => {
  $("intro").classList.add("leave");
  $("mainContent").classList.remove("locked"); $("mainContent").classList.add("unlocked");
  $("topbar")?.classList.add("visible");
  document.querySelector(".topbar").classList.add("visible");
  $("bottomNav").classList.add("visible");
  setTimeout(() => $("intro").style.display = "none", 950);
  if (!reduceMotion) burstStars(window.innerWidth/2, window.innerHeight/2, 35);
  // Start background music from this trusted tap/click.
  if (audio && audio.paused) playSong();
});

// Star canvas
const canvas = $("starfield"), ctx = canvas.getContext("2d");
let stars = [], cw=0, ch=0, dpr=1;
function resizeStars(){
  dpr=Math.min(window.devicePixelRatio||1,2); cw=innerWidth; ch=innerHeight;
  canvas.width=cw*dpr; canvas.height=ch*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:Math.min(190,Math.floor(cw*ch/5200))},()=>({x:Math.random()*cw,y:Math.random()*ch,r:.3+Math.random()*1.4,a:.2+Math.random()*.7,s:.003+Math.random()*.012,p:Math.random()*6.28}));
}
function drawStars(){
  ctx.clearRect(0,0,cw,ch);
  for(const s of stars){s.p+=s.s;ctx.globalAlpha=s.a*(.65+.35*Math.sin(s.p));ctx.fillStyle="#e8eaff";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;if(!reduceMotion)requestAnimationFrame(drawStars);
}
resizeStars();window.addEventListener("resize",resizeStars);drawStars();
function burstStars(x,y,count=20){
  const layer=document.createElement("div");layer.className="burst-layer";layer.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:90;overflow:hidden";document.body.appendChild(layer);
  for(let i=0;i<count;i++){const s=document.createElement("i");const a=Math.random()*Math.PI*2,dist=50+Math.random()*170;s.textContent=Math.random()>.5?"✦":"✧";s.style.cssText=`position:absolute;left:${x}px;top:${y}px;color:${Math.random()>.5?"#e8d5ae":"#c8c9ff"};font-style:normal;font-size:${10+Math.random()*15}px;animation:burstFly .95s ease-out forwards;--tx:${Math.cos(a)*dist}px;--ty:${Math.sin(a)*dist}px`;layer.appendChild(s);}
  setTimeout(()=>layer.remove(),1100);
}
const burstCSS=document.createElement("style");burstCSS.textContent="@keyframes burstFly{to{transform:translate(var(--tx),var(--ty)) rotate(160deg) scale(.2);opacity:0}}";document.head.appendChild(burstCSS);

// Reveal on scroll + active bottom navigation
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view");revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll(".nav-item").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>sectionObserver.observe(s));

// Countdown mengikuti waktu lokal HP yang membuka website
const targetTime = new Date(CONFIG.birthday).getTime();

function updateCountdown() {
  const now = Date.now();
  const diff = Math.max(0, targetTime - now);

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");

  if (diff === 0) {
    document.querySelector(".countdown-label").textContent =
      "HAPPY BIRTHDAY DHIMAS — YOUR DAY IS HERE";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Birthday letter opens on tap, then types
let letterIndex=0,typing=false;
function typeLetter(){
 if(typing)return;typing=true;const text=CONFIG.letter,el=$("typedLetter");
 const step=()=>{if(letterIndex<text.length){el.textContent+=text.charAt(letterIndex++);setTimeout(step,text.charAt(letterIndex-1)==="\n"?170:reduceMotion?0:19)}else{$(".typing-cursor")?.remove();typing=false}};
 step();
}
$("envelope").addEventListener("click",()=>{
 $("envelope").classList.add("opened");$("envelope").classList.add("hidden");$("letterPaper").classList.remove("hidden");
 burstStars(innerWidth/2,innerHeight*.42,18);typeLetter();
});


// Moon cake candles: tap-to-blow works everywhere; microphone blow is optional.
let candlesBlown = false;
function blowCandles() {
  if (candlesBlown) return;
  candlesBlown = true;
  // Keep music playing after the candles are extinguished by voice or button.
  if (audio && audio.paused) playSong();
  $("cakeScene").classList.add("blown");
  $("candlePrompt").textContent = "Wish sent across the universe ✨";
  $("blowCandles").textContent = "Candles are out ♡";
  $("blowCandles").disabled = true;
  $("cakeWish").classList.remove("hidden");
  $("micNote").textContent = "Your wish is on its way. Scroll down for your letter.";
  const rect = $("cakeScene").getBoundingClientRect();
  burstStars(rect.left + rect.width/2, rect.top + rect.height*.48, 32);
}
$("blowCandles").addEventListener("click", blowCandles);

let micStream = null, micContext = null, micFrame = null;
$("micBlow").addEventListener("click", async () => {
  if (candlesBlown) return;
  // The microphone interaction must not interrupt the background soundtrack.
  if (audio && audio.paused) playSong();
  const note = $("micNote");
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
    note.textContent = "Microphone isn't supported here—tap “Blow out the candles” instead.";
    return;
  }
  try {
    note.textContent = "Allow microphone access, then blow gently toward your phone…";
    micStream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    micContext = new AudioContext();
    const source = micContext.createMediaStreamSource(micStream);
    const analyser = micContext.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    let loudFrames = 0;
    const detectBlow = () => {
      if (candlesBlown) return stopMic();
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i=0;i<data.length;i++){const v=(data[i]-128)/128;sum+=v*v;}
      const rms=Math.sqrt(sum/data.length);
      if (rms > 0.105) loudFrames++; else loudFrames=Math.max(0,loudFrames-1);
      if (loudFrames >= 8) { stopMic(); blowCandles(); return; }
      micFrame=requestAnimationFrame(detectBlow);
    };
    micFrame=requestAnimationFrame(detectBlow);
    // Reassert playback after microphone permission/audio capture starts.
    if (audio && audio.paused) playSong();
    note.textContent = "Listening… blow toward the microphone to extinguish the candles.";
  } catch(err) {
    note.textContent = "Microphone permission was not granted. You can still tap the blow-out button.";
    stopMic();
  }
});
function stopMic() {
  if (micFrame) cancelAnimationFrame(micFrame);
  micFrame=null;
  if (micStream) micStream.getTracks().forEach(track=>track.stop());
  micStream=null;
  const closingContext = micContext;
  micContext=null;
  // Mobile Safari may pause media while microphone capture owns the audio session.
  // Release the microphone first, then try to resume the same track from its saved position.
  const resumeMusic = () => {
    if (!audio || !musicStarted || !audio.paused) return;
    const savedTime = audio.currentTime;
    audio.play().then(() => {
      if (Number.isFinite(savedTime) && Math.abs(audio.currentTime-savedTime)>2) audio.currentTime=savedTime;
      playBtn.textContent="❚❚";
      playBtn.setAttribute("aria-label","Pause");
      $("musicToggle").innerHTML='♫ <span>Playing</span>';
      vinyl.classList.add("playing");
      $("micNote").textContent="Candles are out! Music is playing again ♡";
    }).catch(() => {
      // iOS may require a fresh tap after microphone capture; leave a clear recovery action.
      $("micNote").textContent="Candles are out! Tap the Music button once to continue the song ♡";
    });
  };
  if (closingContext && closingContext.state !== "closed") {
    closingContext.close().catch(()=>{}).finally(() => setTimeout(resumeMusic, 250));
  } else {
    setTimeout(resumeMusic, 250);
  }
}

// Photo gallery, 9 slots + accessible lightbox
const gallery=$("gallery");
CONFIG.photos.forEach((photo,i)=>{
 const button=document.createElement("button");button.className="photo-card reveal";button.setAttribute("aria-label",`Open memory ${i+1}`);
 const img=document.createElement("img");img.src=photo.src;img.alt=photo.caption;img.loading="lazy";
 const cap=document.createElement("span");cap.textContent=`MEMORY 0${i+1} · ${photo.caption.toUpperCase()}`;
 button.append(img,cap);gallery.appendChild(button);revealObserver.observe(button);
 button.addEventListener("click",()=>openLightbox(photo.src,photo.caption));
});
const lightbox=document.createElement("div");lightbox.className="lightbox";lightbox.setAttribute("role","dialog");lightbox.setAttribute("aria-modal","true");lightbox.innerHTML='<button aria-label="Close photo">×</button><img alt="">';document.body.appendChild(lightbox);
function openLightbox(src,alt){lightbox.querySelector("img").src=src;lightbox.querySelector("img").alt=alt;lightbox.classList.add("open")}
function closeLightbox(){lightbox.classList.remove("open")}
lightbox.querySelector("button").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});

// Music player: three bundled original ambient tracks
const audio=$("audioPlayer"),playBtn=$("playTrack"),vinyl=$("vinyl");let songIndex=0;
function formatTime(v){v=Math.floor(v||0);return `${Math.floor(v/60)}:${String(v%60).padStart(2,"0")}`}
function loadSong(index){
 songIndex=(index+CONFIG.songs.length)%CONFIG.songs.length;const song=CONFIG.songs[songIndex];
 $("trackTitle").textContent=song.title;$("trackArtist").textContent=song.artist;audio.src=song.src;audio.load();$("seekBar").value=0;
 document.querySelectorAll(".track-choice").forEach((b,i)=>b.classList.toggle("active",i===songIndex));
}
function playSong(){audio.play().then(()=>{playBtn.textContent="❚❚";playBtn.setAttribute("aria-label","Pause");$("musicToggle").innerHTML='♫ <span>Playing</span>';vinyl.classList.add("playing")}).catch(()=>{$("trackArtist").textContent="Tap play again if your browser blocked audio."})}
function pauseSong(){audio.pause();playBtn.textContent="▶";playBtn.setAttribute("aria-label","Play");$("musicToggle").innerHTML='♫ <span>Music</span>';vinyl.classList.remove("playing")}
playBtn.addEventListener("click",()=>audio.paused?playSong():pauseSong());$("musicToggle").addEventListener("click",()=>audio.paused?playSong():pauseSong());
$("prevTrack").addEventListener("click",()=>{loadSong(songIndex-1);playSong()});$("nextTrack").addEventListener("click",()=>{loadSong(songIndex+1);playSong()});
audio.addEventListener("timeupdate",()=>{$("seekBar").value=audio.duration?audio.currentTime/audio.duration*100:0;$("currentTime").textContent=formatTime(audio.currentTime);$("duration").textContent=formatTime(audio.duration)});
$("seekBar").addEventListener("input",e=>{if(audio.duration)audio.currentTime=Number(e.target.value)/100*audio.duration});
audio.addEventListener("ended",()=>{loadSong(songIndex+1);playSong()});
CONFIG.songs.forEach((song,i)=>{const b=document.createElement("button");b.className="track-choice";b.textContent=`0${i+1} · ${song.title}`;b.addEventListener("click",()=>{loadSong(i);playSong()});$("trackList").appendChild(b)});loadSong(0);

// Auto-play music after the visitor's first interaction
let musicStarted = false;

function startMusicAutomatically() {
  if (musicStarted) return;

  playSong();

  // Remove listeners after music successfully starts
  audio.addEventListener("play", function onMusicStarted() {
    musicStarted = true;

    document.removeEventListener(
      "pointerdown",
      startMusicAutomatically
    );

    document.removeEventListener(
      "keydown",
      startMusicAutomatically
    );

    audio.removeEventListener("play", onMusicStarted);
  });
}

// Mobile touch and mouse interaction
document.addEventListener(
  "pointerdown",
  startMusicAutomatically
);

// Keyboard interaction for desktop
document.addEventListener(
  "keydown",
  startMusicAutomatically
);

// Secret message
$("secretForm").addEventListener("submit",e=>{
 e.preventDefault();if($("secretCode").value.trim().toLowerCase()===CONFIG.secretCode.toLowerCase()){
 $("secretText").textContent=CONFIG.secretMessage;$("secretMessage").classList.remove("hidden");$("secretForm").classList.add("hidden");burstStars(innerWidth/2,innerHeight*.55,25)
 }else{$("secretError").textContent="Tanggal dan Bulan Lahir Dhimas ✨";$("secretCode").value="";$("secretCode").focus()}
});

// Gift reveal
$("giftBox").addEventListener("click",()=>{
 if($("giftBox").classList.contains("open"))return;$("giftBox").classList.add("open");$("giftInstruction").classList.add("hidden");
 setTimeout(()=>$("giftReveal").classList.remove("hidden"),450);burstStars(innerWidth/2,innerHeight*.58,30)
});

// Catch-the-stars game
let gameActive=false,score=0,timeLeft=30,gameClock,spawnClock;const arena=$("gameArena");
function startGame(){score=0;timeLeft=30;gameActive=true;$("score").textContent="00";$("gameTime").textContent=timeLeft;$("gameIntro").classList.add("hidden");$("gameResult").classList.add("hidden");arena.querySelectorAll(".game-star").forEach(el=>el.remove());spawnStar();spawnClock=setInterval(spawnStar,720);gameClock=setInterval(()=>{timeLeft--;$("gameTime").textContent=timeLeft;if(timeLeft<=0)endGame()},1000)}
function spawnStar(){if(!gameActive)return;const star=document.createElement("button");star.className="game-star"+(Math.random()>.82?" moon-star":"");star.textContent=star.classList.contains("moon-star")?"☾":"✦";star.setAttribute("aria-label","Catch a star");const pad=25;star.style.left=`${pad+Math.random()*Math.max(0,arena.clientWidth-2*pad-45)}px`;star.style.top=`${25+Math.random()*Math.max(0,arena.clientHeight-80)}px`;star.addEventListener("click",()=>{if(!gameActive)return;score++;$("score").textContent=String(score).padStart(2,"0");star.remove();if(score>=10)endGame(true)});arena.appendChild(star);setTimeout(()=>star.remove(),1700)}
function endGame(won=false){gameActive=false;clearInterval(gameClock);clearInterval(spawnClock);arena.querySelectorAll(".game-star").forEach(el=>el.remove());const result=$("gameResult");result.classList.remove("hidden");result.innerHTML=won?'<div class="game-moon">☾</div><h3>You caught the moon!</h3><p>10 stars collected. May all your wishes find their way to you. ♡</p><button class="btn primary" id="playAgain">Play again</button>':`<div class="game-moon">✧</div><h3>${score} stars for you</h3><p>Every little star is still a wish. Want to try again?</p><button class="btn primary" id="playAgain">Try again</button>`;$("playAgain").addEventListener("click",startGame)}
$("startGame").addEventListener("click",startGame);

// Smooth anchor navigation
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const target=document.querySelector(a.getAttribute("href"));if(target){e.preventDefault();target.scrollIntoView({behavior:reduceMotion?"auto":"smooth"})}}));
