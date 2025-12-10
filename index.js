const plusImg = './images/icon-plus.svg';
const minusImg = './images/icon-minus.svg';

const sections = document.querySelectorAll('section');

sections.forEach(section => {
  const btn = section.querySelector('button');
  const content = section.querySelector('.description');
  const img = btn.querySelector('img');

  btn.addEventListener('click', () => {
    content.classList.toggle('show');

    img.src = content.classList.contains('show') ? minusImg : plusImg;
    
  });
})