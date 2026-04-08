const items = document.querySelectorAll('.anime-pick');
let currentIndex = -1;

function updateActiveState(index) {
    items.forEach(item => item.classList.remove('is-active'));

    if (index >= 0 && index < items.length) {
        currentIndex = index;
        items[currentIndex].classList.add('is-active');
        items[currentIndex].focus({ preventScroll: true }); 
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        let next = (currentIndex + 1) % items.length;
        updateActiveState(next);
    } 
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        let prev = (currentIndex - 1 + items.length) % items.length;
        updateActiveState(prev);
    }
});
items.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        updateActiveState(index);
    });
});
