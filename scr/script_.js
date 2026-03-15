document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openChatBtn');
  const closeBtn = document.getElementById('closeChatBtn');
  const popup = document.getElementById('chatPopup');
  const form = document.getElementById('chatForm');

  // Открыть форму
  openBtn.addEventListener('click', () => {
    popup.classList.remove('hidden');
  });

  // Закрыть форму
  closeBtn.addEventListener('click', () => {
    popup.classList.add('hidden');
  });

// Закрытие меню по клику вне области
document.addEventListener('click', function(e) {
  const contactFloat = document.getElementById('contact-float');
  const contactToggle = document.getElementById('contact-toggle');
  
  if (!contactFloat.contains(e.target)) {
    contactToggle.checked = false;
  }
});

// Закрытие по нажатию Esc
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const contactToggle = document.getElementById('contact-toggle');
    contactToggle.checked = false;
  }
});

console.log('Контактное меню готово.');
});

// Показывать кнопку "Наверх" при прокрутке
window.addEventListener('scroll', function() {
  const btn = document.getElementById('scrollToTopBtn');
  if (window.pageYOffset > 300) {
    btn.classList.add('show');
  } else {
    btn.classList.remove('show');
  }
});

// Плавная прокрутка наверх
document.getElementById('scrollToTopBtn').addEventListener('click', function() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});