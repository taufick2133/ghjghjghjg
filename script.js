document.addEventListener("DOMContentLoaded", () => {
  const stage = document.getElementById('stage');
  const openBtn = document.getElementById('openBtn');
  const bgSong  = document.getElementById('bgSong');
  const bgVideo = document.getElementById('bgVideo');

  openBtn.addEventListener('click', async () => {
    stage.classList.add('revealed');
    burstConfetti(200);

    try { await bgSong.play(); } catch(e){}
    try { bgVideo.muted = true; await bgVideo.play(); } catch(e){}

    startTypewriter();
    startImageCarousel();
    startQuotes();
  });

  /* Typewriter rotating words */
  const words = ["Superstar","Sunshine","Legend","sweartheart"];
  let twIndex=0, charIndex=0, typing=true;
  const twEl=document.getElementById('tw-word');
  function startTypewriter(){
    const speed=100, back=60, hold=1000;
    function tick(){
      const word=words[twIndex];
      if(typing){
        if(charIndex<word.length){
          twEl.textContent+=word.charAt(charIndex++);
        }else{ typing=false; setTimeout(tick,hold); return;}
      }else{
        if(charIndex>0){
          twEl.textContent=word.substring(0,--charIndex);
        }else{ typing=true; twIndex=(twIndex+1)%words.length;}
      }
      setTimeout(tick, typing?speed:back);
    }
    tick();
  }

  /* Image carousel */
  const carousel=document.getElementById('carousel');
  const slides=[...carousel.querySelectorAll('img')];
  let slideIdx=0;
  function startImageCarousel(){
    setInterval(()=>{
      slides[slideIdx].classList.remove('active');
      slideIdx=(slideIdx+1)%slides.length;
      slides[slideIdx].classList.add('active');
    },3000);
  }

  /* Quotes typing */
  const quoteEls=[...document.querySelectorAll('.quote')];
  const quotes=quoteEls.map(q=>q.textContent);
  let qIdx=0,qChar=0,qTyping=true;
  const quotesContainer=document.getElementById('quotes');
  function startQuotes(){
    quoteEls.forEach(q=>q.style.display="none");
    const dyn=document.createElement("div");
    dyn.className="quote active";
    quotesContainer.appendChild(dyn);
    const typeSpeed=80, backSpeed=40, holdTime=1500;
    function tick(){
      const text=quotes[qIdx];
      if(qTyping){
        if(qChar<text.length){
          dyn.textContent+=text.charAt(qChar++);
        }else{ qTyping=false; setTimeout(tick,holdTime); return;}
      }else{
        if(qChar>0){
          dyn.textContent=text.substring(0,--qChar);
        }else{ qTyping=true; qIdx=(qIdx+1)%quotes.length;}
      }
      setTimeout(tick,qTyping?typeSpeed:backSpeed);
    }
    tick();
  }

  /* Confetti */
  const canvas=document.getElementById('confetti');
  const ctx=canvas.getContext('2d');
  let confettiPieces=[];
  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
  window.addEventListener('resize',resize);resize();
  function Confetti(){
    this.x=Math.random()*canvas.width;
    this.y=-20; this.size=6+Math.random()*6;
    this.speed=2+Math.random()*3;
    this.color=`hsl(${Math.random()*360},90%,60%)`;
    this.tilt=Math.random()*2-1;
  }
  function burstConfetti(n=120){ for(let i=0;i<n;i++) confettiPieces.push(new Confetti()); }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettiPieces.forEach((p,i)=>{
      p.y+=p.speed; p.x+=p.tilt;
      ctx.fillStyle=p.color; ctx.fillRect(p.x,p.y,p.size,p.size);
      if(p.y>canvas.height+30) confettiPieces.splice(i,1);
    });
    requestAnimationFrame(draw);
  }
  draw();
});

