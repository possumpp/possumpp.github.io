const hero = document.getElementById('hero-section');
const button = document.getElementById('bg-toggle');

button.addEventListener('click', () => {
    // Replace the URL with your desired new image
    hero.style.backgroundImage = "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('new-background.jpg')";
});