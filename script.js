console.log("Welcome to Rohitash Jangir's Portfolio!");

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

const exploreButton = document.querySelector('.hero .btn');

exploreButton.addEventListener('click', function() {
    console.log("Exploring my projects!");
});

window.addEventListener('load', function() {
    document.querySelector('.hero-content').classList.add('loaded');
});
