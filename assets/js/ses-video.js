/* ses-video.js: Sesli Ajan örnek görüşme videosunda dil değiştirir (18.12.2026). */
(function () {
  var kutu = document.getElementById("sesli-ajan-video");
  if (!kutu) return;
  var video = kutu.querySelector("video"), grup = kutu.querySelector(".ses-diller");
  var dugmeler = [].slice.call(kutu.querySelectorAll(".ses-dil"));
  if (!video || !grup || dugmeler.length < 2) return;
  grup.hidden = false;
  grup.addEventListener("click", function (e) {
    var d = e.target.closest(".ses-dil");
    if (!d || d.getAttribute("aria-pressed") === "true") return;
    var oynuyordu = !video.paused && !video.ended;
    dugmeler.forEach(function (b) { b.setAttribute("aria-pressed", b === d ? "true" : "false"); });
    video.pause();
    video.poster = d.dataset.poster;
    video.setAttribute("aria-label", d.dataset.etiket);
    video.src = d.dataset.src;
    if (oynuyordu) { var p = video.play(); if (p) p.catch(function () {}); }
  });
})();
