const API_KEY = 'api_key=c4087a8d32e4823564ce680643ac8abf';
const BASE_URL = 'https://api.themoviedb.org/3';
const API_URL = BASE_URL + '/trending/all/day?language=en-US&' + API_KEY;
// This url is for popular moives ↓
// /discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const hamburgerMenu = document.querySelector('.hamburger-menu');
const offScreenMenu = document.querySelector('.off-screen-menu');
const brightnessButtonMobile = document.querySelector('#brightnessButton-mobile');
const brightnessButtonDesktop = document.querySelector('#brightnessButton-desktop');
const body = document.body;
const btnSearchDesktop = document.querySelector('.btn-search-desktop');
const searchDesktop = document.querySelector('#search-desktop');
const btnSearchMobile = document.querySelector('.btn-search-mobile');
const searchMobile = document.querySelector('#search-mobile');
const main = document.querySelector('#main');

//----------popcorn function
const popcorn = document.querySelector('.popcorn');
const popcorns = document.querySelector('.popcorns');
const logo = document.querySelector('.logo');



getMoviesData(API_URL)
// 1.create the function getMoviesData(url)
function getMoviesData(url) {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      console.log(data.results)
      showMovies(data.results)
    })
}

// 2.create the function showMovies(data)
function showMovies(data) {
  main.innerHTML = "";

  data.forEach(item => {
    const { title, name, poster_path, overview, media_type } = item;
    const itemEl = document.createElement('div');

    let titleName = "";
    if (media_type === "movie") {
      titleName = title;
    } else if (media_type === "tv") {
      titleName = name;
    } else {
      return "empty"
    }

    itemEl.classList.add('trending');
    itemEl.innerHTML = `
      <img src="${IMG_URL + poster_path}" alt="${titleName}">

        <div class="item-info">
          <h4 class="title">${titleName}</h4>
          <button class="btn-overview">overview</button>
        </div>

        <div class="overview">
          <p>
            ${overview}
          </p>
        </div>
    `
    main.appendChild(itemEl)
  })
  createOverview()
}

// 3. Open/Close overviews
function createOverview() {
  const buttons = document.querySelectorAll('.btn-overview');

  buttons.forEach(btn => {
    btn.addEventListener('click', function () {
      const trendingDiv = btn.closest('.trending');
      const overview = trendingDiv.querySelector('.overview');
      overview.style.transform = 'translateY(0)';
      overview.style.transition = '0.5s ease';

      const overviews = document.querySelectorAll('.overview');

      overviews.forEach(overview => {
        overview.addEventListener('click', function () {
          overview.style.transform = 'translateY(101%)';
        })
      })
    })
  })
}


// 4. Search bar function
btnSearchDesktop.addEventListener('click', async function (e) {
  e.preventDefault();
  const inputValue = searchDesktop.value.toLowerCase().trim();
  console.log(inputValue);

  if (!inputValue) return;

  try {
    const resContent = await fetch(`https://api.themoviedb.org/3/search/multi?query=${inputValue}&${API_KEY}`);
    const contentData = await resContent.json();
    showMovies(contentData.results)
  } catch (err) {
    console.error(err)
  }
})

btnSearchMobile.addEventListener('click', async function (e) {
  e.preventDefault();
  const inputValue = searchMobile.value.toLowerCase().trim();
  console.log(inputValue);

  if (!inputValue) return;

  try {
    const resContent = await fetch(`https://api.themoviedb.org/3/search/multi?query=${inputValue}&${API_KEY}`);
    const contentData = await resContent.json();
    showMovies(contentData.results)
  } catch (err) {
    console.error(err)
  }
})

//5. top-bar functions
hamburgerMenu.addEventListener('click', () => {
  hamburgerMenu.classList.toggle('active');
  offScreenMenu.classList.toggle('active');
})

brightnessButtonMobile.addEventListener('click', () => {
  body.classList.toggle('light-mode');

  const popcornsEl = document.createElement('div');
  popcornsEl.classList.add('popcorns');
  popcornsEl.innerHTML = `
    <img class="popcorn-img" src="./popcorn-space-images/popcorn.jpg" alt="popcorn-img" style="width: 50px; height: 50px; border-radius: 50%;">
  `
  main.appendChild(popcornsEl)
})

brightnessButtonDesktop.addEventListener('click', () => {
  body.classList.toggle('light-mode');

  const popcornsEl = document.createElement('div');
  popcornsEl.classList.add('popcorns');
  popcornsEl.innerHTML = `
    <img class="popcorn-img" src="./popcorn-space-images/popcorn.jpg" alt="popcorn-img" style="width: 50px; height: 50px; border-radius: 50%;">
  `
  main.appendChild(popcornsEl)
})





//----------pop the popcorn function

// popcorn.addEventListener('click', () => {
//   body.style.backgroundImage = "url('./popcorn-space-images/popcorn.jpg')";

// const popcornEl = document.createElement('div');
// popcornEl.classList.add('.popcorn');
// popcornEl.innerHTML = `
// <img src="./popcorn-space-images/popcorn.jpg" alt="popcorn-img" style="width: 50px; height: 50px; border-radius: 50%;">
// `
// popcornEl.style.animationName = "popcorn";
// popcornEl.style.transform = "translateY(100, -100)";
//   console.log("Hellllo!!1")
// })