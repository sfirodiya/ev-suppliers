const input = document.getElementById('search');
const items = Array.from(document.querySelectorAll('#list li'));

input.addEventListener('input', () => {
  const term = input.value.toLowerCase();
  items.forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(term)
      ? ''
      : 'none';
  });
});
