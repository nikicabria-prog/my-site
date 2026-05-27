const moviesData = [
   { title: "Начало", description: "Кобб — талантливый вор, крадущий ценные секреты из глубин подсознания.", posterUrl: "https://images.pexels.com/photos/4624696/pexels-photo-4624696.jpeg?auto=compress&cs=tinysrgb&w=1260&h=720&dpr=1" },
   { title: "Интерстеллар", description: "Человечество на грани вымирания, и группа исследователей отправляется в космос.", posterUrl: "https://images.pexels.com/photos/4624739/pexels-photo-4624739.jpeg?auto=compress&cs=tinysrgb&w=1260&h=720&dpr=1" },
   { title: "Оппенгеймер", description: "История жизни американского физика Роберта Оппенгеймера.", posterUrl: "https://images.pexels.com/photos/4624749/pexels-photo-4624749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=720&dpr=1" },
   { title: "Довод", description: "Агент ЦРУ использует инверсию времени, чтобы предотвратить Третью мировую войну.", posterUrl: "https://images.pexels.com/photos/4624758/pexels-photo-4624758.jpeg?auto=compress&cs=tinysrgb&w=1260&h=720&dpr=1" },
   { title: "Дюна", description: "Наследник дома Атрейдесов Пол отправляется на пустынную планету Арракис.", posterUrl: "https://images.pexels.com/photos/4624765/pexels-photo-4624765.jpeg?auto=compress&cs=tinysrgb&w=1260&h=720&dpr=1" },
  
];

const moviesGrid = document.getElementById('movies-grid');
const loadMoreBtn = document.getElementById('load-more-btn');
const contactForm = document.getElementById('contact-form');
const themeToggleBtn = document.getElementById('theme-toggle');

let currentIndex = 0; 
const batchSize = 3; 

function renderMovies(start, count) {
   const batch = moviesData.slice(start, start + count);
   batch.forEach(movie => {
      const movieCard = document.createElement('article');
      movieCard.classList.add('movie-card');
      movieCard.innerHTML = `
         <img src="${movie.posterUrl}" alt="${movie.title}">
         <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-description">${movie.description}</p>
         </div>
      `;
      moviesGrid.appendChild(movieCard);
   });
   currentIndex += count;

   if (currentIndex >= moviesData.length) {
      loadMoreBtn.style.display = 'none';
   }
}

loadMoreBtn.addEventListener('click', () => renderMovies(currentIndex, batchSize));

function applyTheme(theme) {
   if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggleBtn.setAttribute('aria-label', 'Переключить на светлую тему');
   } else {
      document.body.classList.remove('dark-mode');
      themeToggleBtn.setAttribute('aria-label', 'Переключить на тёмную тему');
   }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
   applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
   applyTheme('dark');
} else {
   applyTheme('light');
}

themeToggleBtn.addEventListener('click', () => {
   const isDark = document.body.classList.toggle('dark-mode');
   const themeToSet = isDark ? 'dark' : 'light';
   localStorage.setItem('theme', themeToSet);
});

function validateEmail(email) {
   const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   return re.test(String(email).toLowerCase());
}

contactForm.addEventListener('submit', function(event) {
   event.preventDefault(); 

   const formData = new FormData(this);
   const data = Object.fromEntries(formData.entries());

   if (!validateEmail(data.email)) {
      alert("Пожалуйста, введите корректный адрес электронной почты.");
      return false; 
   }

   console.log("Данные из формы:", data);

   this.reset();
});

renderMovies(currentIndex, batchSize);