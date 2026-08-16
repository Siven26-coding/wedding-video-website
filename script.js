/* =================================
   MOBILE MENU
================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});


/* =================================
   VIDEO CARD PLAY BUTTON
================================= */

const videos = document.querySelectorAll(".video-card");

document.querySelectorAll(".play-btn").forEach(button => {

  button.addEventListener("click", event => {

    event.stopPropagation();

    const card = button.closest(".video-card");

    const video = card.querySelector("video");

    document.querySelectorAll(".video-card video").forEach(otherVideo => {

      if (otherVideo !== video) {
        otherVideo.pause();
      }

    });


    if (video.paused) {

      video.play();

      button.innerHTML = "❚❚";

    } else {

      video.pause();

      button.innerHTML = "▶";

    }

  });

});


/* =================================
   VIDEO PLAY / PAUSE ICON
================================= */

document.querySelectorAll(".video-card video").forEach(video => {

  video.addEventListener("play", () => {

    const button = video
      .closest(".video-wrapper")
      .querySelector(".play-btn");

    button.innerHTML = "❚❚";

  });


  video.addEventListener("pause", () => {

    const button = video
      .closest(".video-wrapper")
      .querySelector(".play-btn");

    button.innerHTML = "▶";

  });

});


/* =================================
   FULLSCREEN VIDEO MODAL
================================= */

const videoModal = document.getElementById("videoModal");

const modalVideo = document.getElementById("modalVideo");

const closeModal = document.getElementById("closeModal");

const fullscreenBtn = document.getElementById("fullscreenBtn");

const modalDownload = document.getElementById("modalDownload");


/* OPEN MODAL */

document.querySelectorAll(".video-card").forEach(card => {

  card.addEventListener("click", event => {

    if (
      event.target.closest(".download-btn") ||
      event.target.closest(".play-btn")
    ) {
      return;
    }


    const video = card.querySelector("video");

    const source = video.querySelector("source");


    if (!source) {
      return;
    }


    modalVideo.src = source.src;

    modalDownload.dataset.video = source.src;


    videoModal.classList.add("show");

    document.body.classList.add("modal-open");


    modalVideo.play().catch(() => {});

  });

});


/* =================================
   CLOSE MODAL FUNCTION
================================= */

function closeVideoModal() {

  modalVideo.pause();

  modalVideo.removeAttribute("src");

  modalVideo.load();

  videoModal.classList.remove("show");

  document.body.classList.remove("modal-open");

}


/* CLOSE BUTTON */

closeModal.addEventListener("click", () => {

  closeVideoModal();

});


/* CLICK OUTSIDE VIDEO */

videoModal.addEventListener("click", event => {

  if (event.target === videoModal) {

    closeVideoModal();

  }

});


/* ESC KEY */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeVideoModal();

  }

});


/* =================================
   REAL FULLSCREEN
================================= */

fullscreenBtn.addEventListener("click", async () => {

  try {

    if (document.fullscreenElement) {

      await document.exitFullscreen();

      return;

    }


    if (modalVideo.requestFullscreen) {

      await modalVideo.requestFullscreen();

    }

  } catch (error) {

    console.log("Fullscreen error:", error);

  }

});


/* =================================
   MODAL DOWNLOAD
================================= */

modalDownload.addEventListener("click", async () => {

  const videoUrl = modalDownload.dataset.video;

  if (!videoUrl) {
    return;
  }


  const oldText = modalDownload.innerHTML;

  modalDownload.innerHTML = "Downloading...";


  try {

    const response = await fetch(videoUrl);

    if (!response.ok) {
      throw new Error("Video not found");
    }


    const blob = await response.blob();

    const downloadUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = downloadUrl;

    link.download = videoUrl
      .split("/")
      .pop();


    document.body.appendChild(link);

    link.click();

    link.remove();


    URL.revokeObjectURL(downloadUrl);

  } catch (error) {

    const link = document.createElement("a");

    link.href = videoUrl;

    link.download = "";

    link.target = "_blank";

    document.body.appendChild(link);

    link.click();

    link.remove();

  }


  modalDownload.innerHTML = oldText;

});


/* =================================
   CARD DOWNLOAD
================================= */

document.querySelectorAll(".download-btn").forEach(button => {

  button.addEventListener("click", async event => {

    event.stopPropagation();


    const videoUrl = button.dataset.video;

    const oldText = button.innerHTML;

    button.innerHTML = "…";


    try {

      const response = await fetch(videoUrl);

      if (!response.ok) {
        throw new Error("Video not found");
      }


      const blob = await response.blob();

      const downloadUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = downloadUrl;

      link.download = videoUrl
        .split("/")
        .pop();


      document.body.appendChild(link);

      link.click();

      link.remove();


      URL.revokeObjectURL(downloadUrl);

    } catch (error) {

      const link = document.createElement("a");

      link.href = videoUrl;

      link.download = "";

      link.target = "_blank";

      document.body.appendChild(link);

      link.click();

      link.remove();

    }


    button.innerHTML = oldText;

  });

});


/* =================================
   SEARCH + FILTER
================================= */

const filters = document.querySelectorAll(".filter");

const searchInput = document.getElementById("searchInput");

const noResults = document.getElementById("noResults");

let currentFilter = "all";


function filterVideos() {

  const searchText =
    searchInput.value.toLowerCase().trim();


  let visibleVideos = 0;


  videos.forEach(card => {

    const category =
      card.dataset.category;

    const title =
      card.dataset.title.toLowerCase();


    const categoryMatch =
      currentFilter === "all" ||
      category === currentFilter;


    const searchMatch =
      title.includes(searchText);


    if (categoryMatch && searchMatch) {

      card.style.display = "block";

      visibleVideos++;

    } else {

      card.style.display = "none";

    }

  });


  if (visibleVideos === 0) {

    noResults.style.display = "block";

  } else {

    noResults.style.display = "none";

  }

}


/* FILTER BUTTONS */

filters.forEach(button => {

  button.addEventListener("click", () => {

    filters.forEach(btn => {

      btn.classList.remove("active");

    });


    button.classList.add("active");


    currentFilter =
      button.dataset.filter;


    filterVideos();

  });

});


/* SEARCH */

searchInput.addEventListener(
  "input",
  filterVideos
);