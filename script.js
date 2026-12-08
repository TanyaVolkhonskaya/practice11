const username        = document.querySelector("#username");
const bio             = document.querySelector("#bio");
const hobbies         = document.querySelector("#hobbies");
const likesSpan       = document.querySelector("#likes");
const nameInput       = document.querySelector("#nameInput");
const avatar          = document.querySelector("#avatar");
const changeNameBtn   = document.querySelector("#changeNameBtn");
const likeBtn         = document.querySelector("#likeBtn");
const toggleBioBtn    = document.querySelector("#toggleBioBtn");
const toggleHobbiesBtn = document.querySelector("#toggleHobbiesBtn");
const changePhotoBtn  = document.querySelector("#changePhotoBtn");
const themeBtn        = document.querySelector("#themeBtn");
const resetBtn        = document.querySelector("#resetBtn");

let likes = 0;
let photo = 0;
changeNameBtn.addEventListener("click", () => {
  username.textContent = "Мария";
});

likeBtn.addEventListener("click", () => {
  likes++;
  likesSpan.textContent = likes;
});

nameInput.addEventListener("input", () => {
    username.textContent = nameInput.value;
});

toggleBioBtn.addEventListener("click", () => {
  bio.classList.toggle("hidden");
});

toggleHobbiesBtn.addEventListener("click", () => {
  hobbies.classList.toggle("hidden");
});

changePhotoBtn.addEventListener("click", () => {
  const photos = ["images/scale_1200.png",
  "images/image2.png"];
   photo = (photo + 1) % photos.length;
   avatar.src = photos[photo];
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
resetBtn.addEventListener("click", () => {
  likes = 0;
  likesSpan.textContent = likes;
  username.textContent = "Татьяна";
  nameInput.value = "";
  photo = 0;
  avatar.src = photos[0];
  bio.classList.remove("hidden");
  hobbies.classList.add("hidden");
});
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("mouseover", () => {
    btn.title = "Подсказка";
  });
});