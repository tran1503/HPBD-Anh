(() => {
  "use strict";
  const config = window.PINK_DREAM_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);
  const scenes = [...document.querySelectorAll(".scene")];

  function showScene(id) {
    scenes.forEach(scene => scene.classList.toggle("is-active", scene.id === id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showScene(button.dataset.next)));

  const audio = $("#backgroundMusic");
  const audioButton = $("#audioToggle");
  const videoContinueButton = $("#videoContinueButton");
  let musicWasPlayingBeforeVideo = false;
  let youtubePlayer = null;
  let youtubeEnded = false;
  let youtubeReady = false;

  // YouTube IFrame API: video stays hosted on YouTube, so the large MOV file
  // does not need to be uploaded into the GitHub repository.
  window.onYouTubeIframeAPIReady = () => {
    youtubePlayer = new YT.Player("birthdayYoutubePlayer", {
      videoId: "V_I4Xk0sfSE",
      playerVars: { playsinline: 1, rel: 0, controls: 1, modestbranding: 1 },
      events: {
        onReady: () => { youtubeReady = true; },
        onStateChange: async (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            musicWasPlayingBeforeVideo = !audio.paused;
            if (musicWasPlayingBeforeVideo) {
              audio.pause();
              audioButton.classList.remove("is-playing");
              audioButton.innerHTML = "♫ <span>Nhạc tạm dừng khi xem video</span>";
            }
            $("#videoStatus").textContent = "Video đang phát. Em đã tạm dừng nhạc nền để anh nghe rõ âm thanh. ♡";
          }
          if (event.data === YT.PlayerState.ENDED) {
            youtubeEnded = true;
            videoContinueButton.hidden = false;
            $("#videoStatus").textContent = "Anh đã xem hết video rồi. Cùng đến khoảnh khắc thổi nến nhé… ♡";
            if (musicWasPlayingBeforeVideo) {
              try {
                await audio.play();
                audioButton.classList.add("is-playing");
                audioButton.innerHTML = "♫ <span>Đang phát nhạc</span>";
              } catch {
                audioButton.innerHTML = "♫ <span>Chạm để phát nhạc</span>";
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

  videoContinueButton.addEventListener("click", () => {
    if (!youtubeEnded) return;
    showScene("scene-cake");
  });

  $("#knockButton").addEventListener("click", () => {
    $("#passwordForm").hidden = false;
    $("#passwordInput").focus();
  });
  $("#passwordForm").addEventListener("submit", event => {
    event.preventDefault();
    const entered = $("#passwordInput").value.trim().toLocaleUpperCase("vi");
    const expected = String(config.password || "").trim().toLocaleUpperCase("vi");
    if (entered && entered === expected) {
      $(".door-leaf").classList.add("open");
      $("#passwordMessage").textContent = "";
      window.setTimeout(() => showScene("scene-bouquet"), 950);
    } else {
      $("#passwordMessage").textContent = "Mật khẩu chưa đúng rồi, anh thử lại nhé ♡";
      $("#passwordInput").select();
    }
  });

  const photos = [
    ...(config.bouquetPhotos || [])
  ];
  const fallbackPhotos = [
    { src: "assets/images/bouquet-photos/photo-01.jpg", date: "Ngày đầu tiên", caption: "Khoảnh khắc của chúng mình" },
    { src: "assets/images/bouquet-photos/photo-02.jpg", date: "Một ngày thật đẹp", caption: "Có anh và có em" },
    { src: "assets/images/bouquet-photos/photo-03.jpg", date: "Kỷ niệm đáng nhớ", caption: "Nụ cười em thích nhất" },
    { src: "assets/images/bouquet-photos/photo-04.jpg", date: "Ngày hạnh phúc", caption: "Bên nhau là đủ" },
    { src: "assets/images/bouquet-photos/photo-05.jpg", date: "Mãi về sau", caption: "Our forever" },
  ];
  const photoData = fallbackPhotos.map((item, index) => ({ ...item, ...(photos[index] || {}) }));
  document.querySelectorAll(".bouquet-bloom img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.opacity = "0";
      img.parentElement.classList.add("photo-not-added");
    }, { once: true });
  });

  const lightbox = $("#photoLightbox");
  document.querySelectorAll("[data-photo]").forEach(button => {
    button.addEventListener("click", () => {
      const item = photoData[Number(button.dataset.photo)];
      if (!item) return;
      $("#lightboxImage").src = item.src;
      $("#lightboxDate").textContent = item.date || "Một ngày đáng nhớ";
      $("#lightboxCaption").textContent = item.caption || "Kỷ niệm của chúng mình ♡";
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add("is-visible"));
    });
  });
  function closeLightbox() {
    lightbox.classList.remove("is-visible");
    window.setTimeout(() => { lightbox.hidden = true; }, 260);
  }
  $("#closePhoto").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !lightbox.hidden) closeLightbox(); });

  const blowButton = $("#blowButton");
  const wishInput = $("#secretWish");
  const letterContinueButton = $("#letterContinueButton");

  // A wish is required before the candles can be blown out.
  blowButton.addEventListener("click", () => {
    const wish = wishInput.value.trim();
    if (!wish) {
      wishInput.setCustomValidity("Anh hãy viết điều ước trước khi thổi nến nhé ♡");
      wishInput.reportValidity();
      wishInput.focus();
      return;
    }
    wishInput.setCustomValidity("");

    const cake = $("#cakeWrap");
    if (cake.classList.contains("is-blown")) return;

    cake.classList.add("is-blown");
    $("#blowPuff").classList.add("puff-active");
    $("#cakeMessage").textContent = "Điều ước đã được gửi đến vũ trụ. Mong những điều đẹp nhất sẽ tìm đến anh. ♡";
    blowButton.textContent = "Điều ước đã gửi đến vũ trụ ✓";
    blowButton.disabled = true;
    wishInput.disabled = true;

    // Stored locally in this browser only; this is not a remote database.
    try { localStorage.setItem("pinkDreamWish", wish); } catch {}
    letterContinueButton.hidden = false;
    letterContinueButton.focus({ preventScroll: true });
    if (navigator.vibrate) navigator.vibrate([40, 30, 70]);
  });

  wishInput.addEventListener("input", () => wishInput.setCustomValidity(""));
  letterContinueButton.addEventListener("click", () => {
    if (!$("#cakeWrap").classList.contains("is-blown")) return;
    showScene("scene-letter");
  });

  $("#letterPaper").textContent = config.letter || "Anh yêu à,\n\nChúc mừng sinh nhật anh. Cảm ơn anh vì đã là một phần thật đẹp trong thế giới của em. Mong tuổi mới mang đến cho anh thật nhiều bình an, sức khỏe và niềm vui.\n\nEm thương anh rất nhiều. ♡";
  $("#openLetterButton").addEventListener("click", () => {
    const paper = $("#letterPaper");
    const button = $("#openLetterButton");
    if (!paper.hidden) return;
    button.classList.add("is-opening");
    window.setTimeout(() => {
      paper.hidden = false;
      requestAnimationFrame(() => paper.classList.add("letter-revealed"));
      button.classList.add("is-open");
      paper.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 720);
  });

  audio.src = config.music || "assets/music/your-love-song.mp3";
  audioButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        audioButton.classList.add("is-playing");
        audioButton.innerHTML = "♫ <span>Đang phát nhạc</span>";
      } catch {
        audioButton.innerHTML = "♫ <span>Thêm nhạc vào assets/music</span>";
      }
    } else {
      audio.pause();
      audioButton.classList.remove("is-playing");
      audioButton.innerHTML = "♫ <span>Nhạc tình yêu</span>";
    }
  });
})();
