const imgs = document.querySelectorAll('#slider ul img');
const prev_btn = document.querySelector('.control_prev');
const next_btn = document.querySelector('.control_next');

let n = 0

function changeSlide() {
    for (let i = 0; i < imgs.length; i++) { // reset
        imgs[i].style.display = "none";
    }
    imgs[n].style.display = "block";
}

changeSlide();

prev_btn.addEventListener("click", (e) => {
    if (n > 0) {
        n--;
    }
    else{
        n = imgs.length - 1;
    }
    changeSlide();
})

next_btn.addEventListener("click", (e) => {
    if (n < imgs.length-1) {
        n++;
    }else{
        n = 0;
    }
    changeSlide();
})


const scrollContainer = document.querySelectorAll(".products");
for (const item of scrollContainer) {
    item.addEventListener("wheel", (evt) => {
    evt.preventDefault();
    item.scrollLeft += evt.deltaY;
});
}
const countrySelect = document.querySelector('.nav-language select');
const flagImg = document.querySelector('.nav-language img');

// Populate dropdown with ISO codes (2 letters)
for (let code in countryList) {
  const option = document.createElement('option');
  option.value = code;
  option.textContent = code; // show only the 2-letter code
  countrySelect.appendChild(option);
}

// Auto-detect user country
fetch('https://ipapi.co/json/')
  .then(res => res.json())
  .then(location => {
    const code = location.country_code.toUpperCase();
    if (countryList[code]) {
      countrySelect.value = code;
      updateFlag(code);
    }
  });

// Change flag when dropdown changes
countrySelect.addEventListener('change', function () {
  updateFlag(this.value);
});

function updateFlag(code) {
  flagImg.src = `https://flagsapi.com/${code}/flat/64.png`;
}
// Sidebar toggle
const allButton = document.querySelector('.nav-bottom div'); // first "All" button
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeSidebar = document.getElementById('closeSidebar');

allButton.addEventListener('click', () => {
  sidebar.classList.add('active');
  overlay.classList.add('active');
});

closeSidebar.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
});