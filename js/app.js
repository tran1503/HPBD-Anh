
(() => {
  "use strict";

  const config = window.PINK_DREAM_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);

  const scenes = [...document.querySelectorAll(".scene")];

  // Canvas fireworks: lightweight bursts, responsive and reduced-motion aware.
  window.launchBirthdayFireworks = () => {
    const canvas = document.getElementById("birthdayFireworks");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.classList.add("fireworks-visible");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = [];
    const colors = ["#fff0a8", "#ff8fbd", "#fff8fc", "#d78bff", "#ffc66e", "#ff5f9e"];
    const burst = (x, y, count) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.4 + Math.random() * 4.1;
        particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
          life:50+Math.random()*35,max:85,size:1.4+Math.random()*2.5,
          color:colors[(Math.random()*colors.length)|0]});
      }
    };
    burst(innerWidth*.22, innerHeight*.28, reduced?28:85);
    burst(innerWidth*.78, innerHeight*.24, reduced?28:85);
    burst(innerWidth*.5, innerHeight*.18, reduced?20:65);
    if (!reduced) {
      setTimeout(()=>burst(innerWidth*.34,innerHeight*.42,65),420);
      setTimeout(()=>burst(innerWidth*.68,innerHeight*.38,65),760);
    }
    let frame=0;
    const draw=()=>{
      ctx.clearRect(0,0,innerWidth,innerHeight);
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.vy+=.045; p.vx*=.985; p.life--;
        ctx.globalAlpha=Math.max(0,p.life/ p.max);
        ctx.fillStyle=p.color; ctx.shadowBlur=10; ctx.shadowColor=p.color;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
        if(p.life<=0)particles.splice(i,1);
      }
      ctx.globalAlpha=1;ctx.shadowBlur=0;
      if(particles.length && frame++<240) requestAnimationFrame(draw);
      else {ctx.clearRect(0,0,canvas.width,canvas.height);canvas.classList.remove("fireworks-visible");}
    };
    requestAnimationFrame(draw);
  };


  // ==========================================
  // CHUYỂN CẢNH
  // ==========================================

  function showScene(id) {
    scenes.forEach(scene => {
      scene.classList.toggle("is-active", scene.id === id);
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      showScene(button.dataset.next);
    });
  });

  // ==========================================
  // NHẠC NỀN
  // ==========================================

  const audio = $("#backgroundMusic");
  const audioButton = $("#audioToggle");
  const videoContinueButton = $("#videoContinueButton");

const LOVE_MUSIC = config.music || "assets/music/your-love-song.mp3";
const CAKE_MUSIC = "assets/music/happy-birthday-instrumental.wav";

let currentMusic = LOVE_MUSIC;

async function playMusic(src) {
  if (!audio) return;

  if (audio.getAttribute("src") !== src) {
    audio.setAttribute("src", src);
    audio.load();
  }

  audio.loop = true;
  currentMusic = src;

  try {
    await audio.play();

    if (audioButton) {
      audioButton.classList.add("is-playing");
      audioButton.innerHTML = "♫ <span>Đang phát nhạc</span>";
    }
  } catch (error) {
    console.log("Trình duyệt chưa cho phép phát nhạc:", error);
  }
}

  let musicWasPlayingBeforeVideo = false;
  let youtubePlayer = null;
  let youtubeEnded = false;

  // ==========================================
  // VIDEO YOUTUBE
  // ==========================================

  window.onYouTubeIframeAPIReady = () => {
    youtubePlayer = new YT.Player("birthdayYoutubePlayer", {
      videoId: "V_I4Xk0sfSE",

      playerVars: {
        playsinline: 1,
        rel: 0,
        controls: 1,
        modestbranding: 1
      },

      events: {
        onReady: () => {},

        onStateChange: async (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            musicWasPlayingBeforeVideo = !audio.paused;

            if (musicWasPlayingBeforeVideo) {
              audio.pause();

              audioButton.classList.remove("is-playing");
              audioButton.innerHTML =
                "♫ <span>Nhạc tạm dừng khi xem video</span>";
            }

            $("#videoStatus").textContent =
              " ♡";
          }

          if (event.data === YT.PlayerState.ENDED) {
            youtubeEnded = true;
            videoContinueButton.hidden = false;

            $("#videoStatus").textContent =
              "Anh đã xem hết video rồi. Cùng đến khoảnh khắc thổi nến nhé… ♡";

            if (musicWasPlayingBeforeVideo) {
              try {
                await audio.play();

                audioButton.classList.add("is-playing");
                audioButton.innerHTML =
                  "♫ <span>Đang phát nhạc</span>";

              } catch {
                audioButton.innerHTML =
                  "♫ <span>Chạm để phát nhạc</span>";
              }
            }

            musicWasPlayingBeforeVideo = false;
          }
        }
      }
    });
  };

  const youtubeApi = document.createElement("script");
  youtubeApi.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(youtubeApi);


if (videoContinueButton) {
  videoContinueButton.addEventListener("click", () => {
    if (!youtubeEnded) return;
    showScene("scene-cake");
    playMusic(CAKE_MUSIC);
  });
}


  // ==========================================
  // CỬA VÀ MẬT KHẨU
  // ==========================================

  $("#knockButton").addEventListener("click", () => {
    $("#passwordForm").hidden = false;
    $("#passwordInput").focus();
  });

  $("#passwordForm").addEventListener("submit", event => {
    event.preventDefault();

    const entered = $("#passwordInput").value
      .trim()
      .toLocaleUpperCase("vi");

    const expected = String(config.password || "")
      .trim()
      .toLocaleUpperCase("vi");

    if (entered && entered === expected) {
      // Ghi nhận lượt truy cập và thời gian; không gửi mật khẩu lên Google Sheets.
      const visitUrl = String(config.googleAppsScriptUrl || "").trim();
      if (visitUrl) {
        fetch(visitUrl, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams({ event: "visit" })
        }).catch(error => console.error("Không ghi được lượt truy cập:", error));
      }
      playMusic(LOVE_MUSIC);
      $(".door-leaf").classList.add("open");

      $("#passwordMessage").textContent = "";

      window.setTimeout(() => {
        showScene("scene-bouquet");
        playMusic(LOVE_MUSIC);
      }, 950);

    } else {
      $("#passwordMessage").textContent =
        "Mật khẩu chưa đúng rồi, anh thử lại nhé ♡";

      $("#passwordInput").select();
    }
  });

  // ==========================================
  // BÓ HOA KỶ NIỆM
  // ==========================================

  const photos = [
    ...(config.bouquetPhotos || [])
  ];

  const fallbackPhotos = [
    {
      src: "assets/images/bouquet-photos/photo-01.jpg",
      date: "Ngày đầu tiên",
      caption: "Khoảnh khắc của chúng mình"
    },
    {
      src: "assets/images/bouquet-photos/photo-02.jpg",
      date: "Một ngày thật đẹp",
      caption: "Có anh và có em"
    },
    {
      src: "assets/images/bouquet-photos/photo-03.jpg",
      date: "Kỷ niệm đáng nhớ",
      caption: "Nụ cười em thích nhất"
    },
    {
      src: "assets/images/bouquet-photos/photo-04.jpg",
      date: "Ngày hạnh phúc",
      caption: "Bên nhau là đủ"
    },
    {
      src: "assets/images/bouquet-photos/photo-05.jpg",
      date: "Mãi về sau",
      caption: "Our forever"
    }
  ];

  const photoData = fallbackPhotos.map((item, index) => ({
    ...item,
    ...(photos[index] || {})
  }));

  document.querySelectorAll(".bouquet-bloom img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.opacity = "0";
      img.parentElement.classList.add("photo-not-added");
    }, { once: true });
  });

  // ==========================================
  // XEM ẢNH KỶ NIỆM
  // ==========================================

  const lightbox = $("#photoLightbox");

  document.querySelectorAll("[data-photo]").forEach(button => {
    button.addEventListener("click", () => {
      const item = photoData[Number(button.dataset.photo)];

      if (!item) return;

      $("#lightboxImage").src = item.src;

      $("#lightboxDate").textContent =
        item.date || "Một ngày đáng nhớ";

      $("#lightboxCaption").textContent =
        item.caption || "Kỷ niệm của chúng mình ♡";

      lightbox.hidden = false;

      requestAnimationFrame(() => {
        lightbox.classList.add("is-visible");
      });
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("is-visible");

    window.setTimeout(() => {
      lightbox.hidden = true;
    }, 260);
  }

  $("#closePhoto").addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // ==========================================
  // THỔI NẾN VÀ GỬI ĐIỀU ƯỚC
  // ==========================================

  const blowButton = $("#blowButton");
  const wishInput = $("#secretWish");
  const letterContinueButton = $("#letterContinueButton");

  blowButton.addEventListener("click", () => {
    const wish = wishInput.value.trim();

    // Bắt buộc nhập điều ước.
    if (!wish) {
      wishInput.setCustomValidity(
        "Anh hãy viết điều ước trước khi thổi nến nhé ♡"
      );

      wishInput.reportValidity();
      wishInput.focus();
      return;
    }

    wishInput.setCustomValidity("");

    const cake = $("#cakeWrap");

    if (cake.classList.contains("is-blown")) return;

    // Hiệu ứng thổi nến.
    cake.classList.add("is-blown");

    // Hiệu ứng pháo hoa.
    if (typeof launchBirthdayFireworks === "function") {
      launchBirthdayFireworks();
    }

    $("#blowPuff").classList.add("puff-active");

    // Không hiển thị thông báo gửi điều ước.
    $("#cakeMessage").textContent =
      "Mong mọi điều ước đẹp nhất sẽ trở thành hiện thực. ♡";

    blowButton.textContent = "Thổi nến rồi ♡";
    blowButton.disabled = true;
    wishInput.disabled = true;

    // Gửi điều ước lên Google Sheets.
    // Không lưu mật khẩu hoặc thông tin bí mật.
    const sheetUrl = String(
      config.googleAppsScriptUrl || ""
    ).trim();

    if (sheetUrl) {
      fetch(sheetUrl, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({
          wish: wish
        })
      }).catch(error => {
        console.error(
          "Không gửi được điều ước lên Google Sheets:",
          error
        );
      });
    }

    // Không hiển thị danh sách điều ước trên website.
    // Không có chức năng xem lại điều ước trên website.

    letterContinueButton.hidden = false;

    letterContinueButton.focus({
      preventScroll: true
    });

    if (navigator.vibrate) {
      navigator.vibrate([40, 30, 70]);
    }
  });

  wishInput.addEventListener("input", () => {
    wishInput.setCustomValidity("");
  });

  // ==========================================
  // LÁ THƯ CHÚC MỪNG
  // ==========================================

  letterContinueButton.addEventListener("click", () => {
    if (!$("#cakeWrap").classList.contains("is-blown")) {
      return;
    }

    showScene("scene-letter");
  });

  


$("#letterPaper").textContent = `Anh yêu à,

Chúc mừng sinh nhật người em thương! ♡

Hôm nay là ngày thật đặc biệt, vì đó là ngày một người tuyệt vời như anh được sinh ra. Em mong tuổi mới sẽ dịu dàng với anh hơn, mang đến cho anh thật nhiều sức khỏe, bình an, may mắn và những niềm vui bất ngờ.

Em mong mọi điều anh đang cố gắng sẽ dần có kết quả, những ước mơ anh ấp ủ sẽ từng bước trở thành hiện thực. Mong anh luôn có đủ tự tin để theo đuổi điều mình thích, đủ mạnh mẽ để vượt qua những ngày không vui và luôn có thật nhiều lý do để mỉm cười.

Cảm ơn anh vì đã đến bên em, vì những khoảnh khắc đáng yêu, những cái ôm và cả những điều bình dị mà chúng ta cùng chia sẻ. Em thật sự trân trọng sự hiện diện của anh trong cuộc sống của em.

Em biết rằng trong tình yêu sẽ có những lúc chúng ta không hiểu được suy nghĩ của nhau, có những lúc giận hờn, vô tình làm đối phương buồn. Nhưng em mong rằng sau tất cả, chúng ta vẫn sẽ đủ kiên nhẫn để lắng nghe, đủ bao dung để thấu hiểu và đủ yêu thương để không dễ dàng buông tay.

Em không mong chúng ta sẽ mãi chẳng bao giờ cãi vã, em chỉ mong dù có chuyện gì xảy ra, cả hai vẫn muốn cùng nhau giải quyết, cùng nhau trưởng thành và tiếp tục nắm tay nhau đi về phía trước.

Anh không cần lúc nào cũng phải mạnh mẽ hay hoàn hảo. Chỉ cần anh sống vui vẻ, khỏe mạnh và hạnh phúc, với em như vậy đã là một điều vô cùng đáng quý rồi.

Mong rằng không chỉ sinh nhật năm nay, mà thật nhiều năm sau nữa, người bên cạnh anh vẫn là em, và người bên cạnh em vẫn luôn là anh.

Chúc mừng sinh nhật anh yêu!
Mong thế giới luôn dịu dàng với anh, và mong em sẽ luôn là một phần nhỏ bé mang đến niềm vui trong thế giới ấy.

Em thương anh nhiều hơn những gì em có thể viết thành lời. ♡`;


const heartLayer = $("#letterHeartLayer");
let heartTimer = null;
function spawnLetterHeart() {
  if (!heartLayer || !$("#scene-letter").classList.contains("is-active")) return;
  const heart = document.createElement("span");
  heart.className = "floating-letter-heart";
  heart.textContent = Math.random() > .22 ? "♡" : "♥";
  heart.style.left = (5 + Math.random() * 90) + "%";
  heart.style.setProperty("--heart-drift", (Math.random() * 100 - 50) + "px");
  heart.style.setProperty("--heart-duration", (6 + Math.random() * 4) + "s");
  heart.style.setProperty("--heart-size", (14 + Math.random() * 23) + "px");
  heart.style.setProperty("--heart-color", ["#d66d9d","#e99abc","#c77da8","#f0b3cf"][(Math.random()*4)|0]);
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 10500);
}



  $("#openLetterButton").addEventListener("click", () => {
    const paper = $("#letterPaper");
    const button = $("#openLetterButton");
    if (!paper.hidden) return;
    button.classList.add("is-opening");
    window.setTimeout(() => {
      paper.hidden = false;
      requestAnimationFrame(() => paper.classList.add("letter-revealed"));
      button.classList.add("is-open");
      paper.scrollIntoView({behavior:"smooth",block:"nearest"});
      // Hearts begin drifting once the letter is revealed.
      for (let i=0;i<9;i++) setTimeout(spawnLetterHeart, i*180);
      if (!heartTimer) heartTimer = setInterval(spawnLetterHeart, 620);
    }, 720);
  });

  // Re-entering the letter scene resumes a subtle heart stream.
  document.querySelectorAll("[data-next='scene-letter']").forEach(button => {
    button.addEventListener("click", () => {
      setTimeout(() => {
        if (!heartTimer) heartTimer = setInterval(spawnLetterHeart, 780);
      }, 300);
    });
  });

  // ==========================================
  
audio.setAttribute("src", LOVE_MUSIC);
audio.loop = true;
audio.preload = "auto";

audioButton.addEventListener("click", async () => {
  if (audio.paused) {
    await playMusic(currentMusic);
  } else {
    audio.pause();
    audioButton.classList.remove("is-playing");
    audioButton.innerHTML = "♫ <span>Nhạc tình yêu</span>";
  }
});


})();
