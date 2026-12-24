// Corações flutuando ao fundo
const heartsBg = document.getElementById('heartsBg');
for (let i = 0; i < 18; i++) {
  const h = document.createElement('div');
  h.className = 'heart-float';
  h.textContent = ['❤', '💖', '💕', '💗'][i % 4];
  h.style.left = Math.random() * 100 + 'vw';
  h.style.fontSize = (14 + Math.random() * 18) + 'px';
  h.style.animationDuration = (9 + Math.random() * 12) + 's';
  h.style.animationDelay = (Math.random() * 10) + 's';
  heartsBg.appendChild(h);
}

// Músicas e letras sincronizadas
const tracks = {
  perdoname: {
    title: "Perdóname",
    artist: "La Factoría ft. Eddy Lover",
    src: "perdoname.mp3",
    lyrics: [
      { time: 0, text: "♪ Perdóname – La Factoría ft. Eddy Lover ♪" },
      { time: 11, text: "Mami, yo sé que no estás bien" },
      { time: 14, text: "Y piensas que ya te dejé de querer" },
      { time: 19, text: "Estás equivocada y yo lo sé que fallé" },
      { time: 23, text: "Porque fui infiel la noche de ayer" },
      { time: 26, text: "Y siempre me arrepentiré" },
      { time: 30, text: "Y de rodillas te pido, mujer" },
      { time: 33, text: "Que si alguna vez sentiste algo lindo por mí" },
      { time: 39, text: "Perdóname, perdóname" },
      { time: 45, text: "Que si alguna vez sentiste algo lindo por mí" },
      { time: 51, text: "Perdóname, perdóname" },
      { time: 58, text: "¿Cómo quieres que te perdone si te fuiste de mi lado" },
      { time: 61, text: "sin dejarme ninguna explicación?" },
      { time: 64, text: "No te importó si yo comía o sufría" },
      { time: 67, text: "o se partía en dos mi corazón" },
      { time: 70, text: "Ahora me vienes a confesar que estás arrepentido" },
      { time: 73, text: "que hay mucha herida que sanar y en ti yo no confío" },
      { time: 76, text: "Yo pensé que solamente tú eras mío" },
      { time: 79, text: "y a ti yo te lo di todo, a la grande, tío" },
      { time: 82, text: "Come back to me, please, I'm sorry" },
      { time: 85, text: "Si tú no estás conmigo, mami, I am lonely" },
      { time: 88, text: "Cuando estamos en la camita, baby, we are burning" },
      { time: 91, text: "Te lo hago toda la noche también in the morning" },
      { time: 94, text: "Okay, tú dices que no siento amor" },
      { time: 97, text: "Ven y tócame, siente cómo late el corazón" },
      { time: 100, text: "Te pido perdón por lo que pasó" },
      { time: 103, text: "Baby, tenme compasión" },
      { time: 106, text: "Y si alguna vez sentiste algo lindo por mí" },
      { time: 112, text: "Perdóname, perdóname" },
      { time: 118, text: "Si alguna vez sentiste algo lindo por mí" },
      { time: 124, text: "Perdóname, perdóname" },
      { time: 131, text: "Voy a darte una segunda oportunidad, quiero confesarte" },
      { time: 134, text: "que yo nunca te dejé de amar" },
      { time: 137, text: "De mi parte, de seguro no te voy a fallar" },
      { time: 140, text: "No te pagaré con la misma moneda, te voy a amar" },
      { time: 143, text: "Vamos a darnos mucho amor, quiero vivir en la felicidad" },
      { time: 146, text: "Pero sin temor que tú nunca me vayas a dejar" },
      { time: 149, text: "Yo te amo, tú me amas y esa es toda la realidad" },
      { time: 152, text: "Vamos a prender esta llama, vamos a amarnos de verdad" },
      { time: 155, text: "Y si alguna vez sentiste algo lindo por mí" },
      { time: 161, text: "Perdóname, perdóname" },
      { time: 167, text: "Si alguna vez sentiste algo lindo por mí" },
      { time: 173, text: "Perdóname, perdóname" },
      { time: 180, text: "Y una vez y otra vez quiero tenerte piel a piel" },
      { time: 186, text: "No me castigues, no, bebé, no te quiero perder" },
      { time: 192, text: "Una vez y otra vez quiero tenerte piel a piel" },
      { time: 198, text: "No me castigues, no, bebé, no te quiero perder" },
      { time: 205, text: "No te quiero perder, no te quiero perder" },
      { time: 218, text: "Al igual que tú me siento mal..." },
      { time: 224, text: "Al igual que tú me siento mal..." }
    ]
  },

  tiroteo_remix: {
    title: "Tiroteo (Remix)",
    artist: "Marc Seguí, Rauw Alejandro & Pol Granch",
    src: "tiroteo_remix.mp3",
    lyrics: [
      { time: 0, text: "♪ Tiroteo (Remix) – Marc Seguí, Rauw Alejandro & Pol Granch ♪" },
      { time: 1, text: "Cuando tú empiezas" },
      { time: 5, text: "Ojalá nunca termine" },
      { time: 9, text: "Porque siempre que me besas" },
      { time: 13, text: "Florecen to' los jardines" },
      { time: 17, text: "Pero se fue el sol y nunca volvió" },
      { time: 21, text: "Me sentí como un niño sin luz, con miedo" },
      { time: 25, text: "Este cuento de hadas al final cambió" },
      { time: 29, text: "Me llenó de promesas que nunca cumplió" },
      { time: 33, text: "Me dijiste que te vas" },
      { time: 37, text: "Que estás en busca de algo más" },
      { time: 41, text: "Yo como un tonto en tu portal" },
      { time: 45, text: "Si como un perro soy leal" },
      { time: 49, text: "Y ahora quiero que vuelvas como un niño los findes" },
      { time: 53, text: "Desde que te has ido no hacen gracia los chistes" },
      { time: 57, text: "Me he cortado el pelo, me he comprado otro tinte" },
      { time: 61, text: "Buscando a ver si encuentro alguna como tú en Tinder" },
      { time: 65, text: "Mi niña, eres la musa de mis canciones tristes" },
      { time: 69, text: "No puedo cerrar los ojos mientras te me desvistes" },
      { time: 73, text: "Haces que de mí se vayan to' mis despistes" },
      { time: 77, text: "Es que olvidarte no será una tarea simple" },
      { time: 82, text: "Se me congela el mundo siempre que nos vemos" },
      { time: 86, text: "Discutir contigo es como un tiroteo" },
      { time: 90, text: "Y pienso morirme el primero" },
      { time: 97, text: "Tú y yo los dos juntitos frente al mar" },
      { time: 101, text: "Sé por dónde quieres ir a parar" },
      { time: 105, text: "Aunque mires así no servirá" },
      { time: 109, text: "Si es que nos entendemos sin hablar" },
      { time: 113, text: "Muero cuando te vas" },
      { time: 117, text: "Toco el cielo si estás" },
      { time: 121, text: "Sentada en mi portal" },
      { time: 125, text: "Siempre haciéndote esperar" },
      { time: 129, text: "Y ahora quiero que vuelvas como un niño los findes" },
      { time: 133, text: "Desde que te has ido no hacen gracia los chistes" },
      { time: 137, text: "Me he cortado el pelo, me he comprado otro tinte" },
      { time: 141, text: "Buscando a ver si encuentro alguna como tú en Tinder" },
      { time: 145, text: "Mi niña, eres la prota de mis canciones tristes" },
      { time: 149, text: "No puedo cerrar los ojos mientras te me desvistes" },
      { time: 153, text: "Tú dile a las demás que no me quedan más chicles" },
      { time: 157, text: "Solo te doy a ti el amor, es así de simple" },
      { time: 162, text: "Se me congela el mundo siempre que nos vemos" },
      { time: 166, text: "Discutir contigo es como un tiroteo" },
      { time: 170, text: "Y pienso morirme el primero" },
      { time: 177, text: "Tú y yo los dos juntitos sin pensar" },
      { time: 181, text: "Contigo como un niño en Toys 'R' Us" },
      { time: 185, text: "Que se apague la luz en Navidad" },
      { time: 189, text: "Si desprendemos electricidad" },
      { time: 193, text: "Mira que yo lo intento pero te desvaneces" },
      { time: 197, text: "Siempre me hago el contento pero hoy no me apetece" },
      { time: 201, text: "Y no entienden que siempre ha sido diferente" },
      { time: 205, text: "Como Venecia sin agua, como Madrid sin gente" },
      { time: 209, text: "Y ahora quiero que vuelvas como un niño los findes" },
      { time: 213, text: "Desde que te has ido no hacen gracia los chistes" },
      { time: 217, text: "Me he cortado el pelo, me he comprado otro tinte" },
      { time: 221, text: "Buscando a ver si encuentro alguna como tú en Tinder" },
      { time: 225, text: "Mi niña, eres la prota de mis canciones tristes" },
      { time: 229, text: "No puedo cerrar los ojos mientras te me desvistes" },
      { time: 233, text: "Tú dile a las demás que no me quedan más chicles" },
      { time: 237, text: "Solo te doy a ti el amor, es así de simple" },
      { time: 242, text: "Se me congela el mundo siempre que nos vemos" },
      { time: 246, text: "Discutir contigo es como un tiroteo" },
      { time: 250, text: "Y pienso morirme el primero" },
      { time: 258, text: "Siempre te vas de mí..." },
      { time: 266, text: "This is the remix..." }
    ]
  },

  motor_y_motivo: {
    title: "Motor y Motivo",
    artist: "Grupo 5",
    src: "motor_y_motivo.mp3",
    lyrics: [
      { time: 0, text: "♪ Motor y Motivo – Grupo 5 ♪" },
      { time: 17, text: "Luz de mis ojos, aire que respiro" },
      { time: 21, text: "Eres en mi vida motor y motivo" },
      { time: 25, text: "Ayer tan lejana, hoy tan dentro mío" },
      { time: 29, text: "Solo con mirarte me has hecho cautivo" },
      { time: 33, text: "Ocupas mi mente un noventa por ciento" },
      { time: 37, text: "Tu nombre pronuncio, muero por tus besos" },
      { time: 41, text: "Emocionaste a mi mundo sereno" },
      { time: 45, text: "Te has adueñado de mis sentimientos" },
      { time: 49, text: "¿Ay, cómo has hecho para que te quiera?" },
      { time: 53, text: "Dependo de ti como planta a la tierra" },
      { time: 57, text: "Sin mover un dedo me has hecho adorarte" },
      { time: 61, text: "A primera vista me enamoraste" },
      { time: 65, text: "Te regalo mi vida, mi cariño sincero" },
      { time: 69, text: "Mi alma, mis sueños y todo lo que quiero" },
      { time: 73, text: "Y no me cansa decirte te amo" },
      { time: 77, text: "Le grito al mundo: te amo, te amo" },
      { time: 82, text: "No sabes cuánto te amo..." },
      { time: 100, text: "Luz de mis ojos, aire que respiro" },
      { time: 104, text: "Eres en mi vida motor y motivo" },
      { time: 108, text: "Ayer tan lejana, hoy tan dentro mío" },
      { time: 112, text: "Solo con mirarte me has hecho cautivo" },
      { time: 116, text: "Ocupas mi mente un noventa por ciento" },
      { time: 120, text: "Tu nombre pronuncio, muero por tus besos" },
      { time: 124, text: "Emocionaste a mi mundo sereno" },
      { time: 128, text: "Te has adueñado de mis sentimientos" },
      { time: 132, text: "¿Ay, cómo has hecho para que te quiera?" },
      { time: 136, text: "Dependo de ti como planta a la tierra" },
      { time: 140, text: "Sin mover un dedo me has hecho adorarte" },
      { time: 144, text: "A primera vista me enamoraste" },
      { time: 148, text: "Te regalo mi vida, mi cariño sincero" },
      { time: 152, text: "Mi alma, mis sueños y todo lo que quiero" },
      { time: 156, text: "Y no me cansa decirte te amo" },
      { time: 160, text: "Le grito al mundo: te amo, te amo" },
      { time: 199, text: "¿Ay, cómo has hecho para que te quiera?" },
      { time: 203, text: "Dependo de ti como planta a la tierra" },
      { time: 207, text: "Sin mover un dedo me has hecho adorarte" },
      { time: 211, text: "A primera vista me enamoraste" },
      { time: 215, text: "Te regalo mi vida, mi cariño sincero" },
      { time: 219, text: "Mi alma, mis sueños y todo lo que quiero" },
      { time: 223, text: "Y no me cansa decirte te amo" },
      { time: 227, text: "Le grito al mundo: te amo, te amo" }
    ]
  },

  amor: {
    title: "Amor",
    artist: "Emmanuel Cortés",
    src: "amor.mp3",
    lyrics: [
      { time: 0, text: "♪ Amor – Emmanuel Cortés ♪" },
      { time: 30, text: "Mami, eres lo que quiero" },
      { time: 34, text: "Cuando veo tu sonrisa" },
      { time: 38, text: "Es lo que me debilita" },
      { time: 42, text: "Quiero llevarte a una cita" },
      { time: 46, text: "Y yo te quiero enseñar todo" },
      { time: 50, text: "El amor que yo te tengo" },
      { time: 54, text: "Tan sencilla que tú eres" },
      { time: 58, text: "Para mí tú eres perfecta" },
      { time: 62, text: "Yo te quiero amar, te quiero enseñar" },
      { time: 68, text: "El amor y más, si eres perfecta" },
      { time: 74, text: "Tu cuerpo hermoso que luce tan bello" },
      { time: 80, text: "Y esos ojitos ni se diga más" },
      { time: 88, text: "Ni se diga más..." },
      { time: 112, text: "No quiero perder tus besos" },
      { time: 116, text: "Nuestra historia es un cuento" },
      { time: 120, text: "Mi querida, la que quiero" },
      { time: 124, text: "Tú eres mi gran deseo" },
      { time: 128, text: "Y yo te quiero enseñar todo" },
      { time: 132, text: "El amor que yo te tengo" },
      { time: 136, text: "Tan sencilla que tú eres" },
      { time: 140, text: "Para mí tú eres perfecta" },
      { time: 144, text: "Yo te quiero amar, te quiero enseñar" },
      { time: 150, text: "El amor y más, si eres perfecta" },
      { time: 156, text: "Tu cuerpo hermoso que luce tan bello" },
      { time: 162, text: "Y esos ojitos ni se diga más" },
      { time: 170, text: "Ni se diga más..." }
    ]
  }
};


const audio = document.getElementById('sharedAudio');
let currentTrackKey = null;

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function renderPlayers() {
  document.querySelectorAll('.player-slot').forEach(slot => {
    const key = slot.dataset.track;
    const tr = tracks[key];
    const lyricsHtml = tr.lyrics.map((l, idx) =>
      `<div class="lyric-line" data-track="${key}" data-idx="${idx}" onclick="seekTo('${key}', ${l.time})">${l.text}</div>`
    ).join('');
    slot.innerHTML = `
      <div class="spotify-player" data-track="${key}">
        <div class="player-top">
          <div class="vinyl"></div>
          <div class="track-info">
            <div class="track-label">Tocando agora</div>
            <div class="track-title">${tr.title}</div>
            <div class="track-artist">${tr.artist}</div>
          </div>
          <button class="play-btn" onclick="togglePlay('${key}')">▶</button>
        </div>
        <div class="progress-wrap">
          <input type="range" class="progress-bar-input" min="0" max="100" value="0" oninput="onScrub('${key}', this.value)" />
          <div class="time-row">
            <span class="curr-time">0:00</span>
            <span class="dur-time">0:00</span>
          </div>
        </div>
        <div class="lyrics-panel">
          <div class="lyrics-hint">Letra sincronizada · Clique numa linha para pular</div>
          ${lyricsHtml}
        </div>
      </div>
    `;
  });
}
function togglePlay(key) {
  const tr = tracks[key];
  if (currentTrackKey !== key) {
    currentTrackKey = key;
    audio.src = tr.src;
    audio.play().catch(() => {});
  } else if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
  updateUI();
}

function seekTo(key, sec) {
  if (currentTrackKey !== key) {
    currentTrackKey = key;
    audio.src = tracks[key].src;
  }
  audio.currentTime = sec;
  audio.play().catch(() => {});
  updateUI();
}

function onScrub(key, val) {
  if (currentTrackKey === key && audio.duration) {
    audio.currentTime = (val / 100) * audio.duration;
  }
}

function updateUI() {
  document.querySelectorAll('.spotify-player').forEach(p => {
    const key = p.dataset.track;
    const isCurrent = key === currentTrackKey;
    const isPlaying = isCurrent && !audio.paused;
    p.querySelector('.vinyl').classList.toggle('spinning', isPlaying);
    p.querySelector('.play-btn').textContent = isPlaying ? '❚❚' : '▶';
    if (isCurrent) {
      p.querySelector('.curr-time').textContent = formatTime(audio.currentTime);
      p.querySelector('.dur-time').textContent = formatTime(audio.duration);
      if (audio.duration) {
        p.querySelector('.progress-bar-input').value = (audio.currentTime / audio.duration) * 100;
      }
      const lines = tracks[key].lyrics;
      let activeIdx = 0;
      for (let i = 0; i < lines.length; i++) {
        if (audio.currentTime >= lines[i].time) activeIdx = i;
      }
      p.querySelectorAll('.lyric-line').forEach((el, idx) => {
        const isActive = idx === activeIdx;
        if (isActive && !el.classList.contains('active')) {
          el.classList.add('active');
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (!isActive) {
          el.classList.remove('active');
        }
      });
    }
  });
}
audio.addEventListener('timeupdate', updateUI);
audio.addEventListener('play', updateUI);
audio.addEventListener('pause', updateUI);
audio.addEventListener('loadedmetadata', updateUI);

renderPlayers();

// Navegação entre as 9 telas
function goToScreen(num) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + num);
  if (target) target.classList.add('active');

  document.querySelectorAll('.top-nav .nav-btn').forEach((b, idx) => {
    b.classList.toggle('active', idx + 1 === num);
  });

  if (num === 8 || num === 9) {
    audio.pause();
  }
  if (num !== 8) {
    const vz = document.getElementById('videoZeVaqueiro');
    if (vz) vz.pause();
  }
  if (num !== 9) {
    const v1 = document.getElementById('meuVideo1');
    const v2 = document.getElementById('meuVideo2');
    if (v1) v1.pause();
    if (v2) v2.pause();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Sequência da Tela 9 (video_1.mp4 -> video_2.mp4)
const video1 = document.getElementById('meuVideo1');
const video2 = document.getElementById('meuVideo2');
const boxVideo1 = document.getElementById('boxVideo1');
const boxVideo2 = document.getElementById('boxVideo2');

function showVideo2() {
  if (video1) video1.pause();
  boxVideo1.style.opacity = '0';
  setTimeout(() => {
    boxVideo1.classList.add('video-hidden');
    boxVideo2.classList.remove('video-hidden');
    setTimeout(() => { boxVideo2.style.opacity = '1'; }, 50);
  }, 450);
}

function showVideo1() {
  if (video2) video2.pause();
  boxVideo2.style.opacity = '0';
  setTimeout(() => {
    boxVideo2.classList.add('video-hidden');
    boxVideo1.classList.remove('video-hidden');
    setTimeout(() => { boxVideo1.style.opacity = '1'; }, 50);
  }, 450);
}

if (video1 && video2) {
  video1.addEventListener('ended', showVideo2);
}

// Lightbox
function openLightbox(el) {
  const img = el.querySelector('img');
  if (!img) return;
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
