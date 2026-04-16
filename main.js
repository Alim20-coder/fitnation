document.addEventListener('DOMContentLoaded', () => {
    const joinBtn = document.getElementById('joinBtn');

    joinBtn.addEventListener('click', function() {
        this.innerHTML = 'جاري التحويل...';
        this.style.opacity = '0.7';
        
        setTimeout(() => {
            alert('أهلاً بك في أكاديمية Fitnation Pro! برجاء الضغط علي زر تواصل الأن بداخل القائمة  أعلي الصفحة للتواصل.');
            this.innerHTML = 'انضم إلينا الآن';
            this.style.opacity = '1';
        }, 1500);
    });

    document.querySelector('.hero-section').addEventListener('mousemove', (e) => {
        const glow = document.querySelector('.glow-bg');
        let x = e.clientX;
        let y = e.clientY;
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
    });
});
// Hero End Script 


window.addEventListener('scroll', () => {
    const aboutSection = document.querySelector('.about-section');
    const position = aboutSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight * 0.75) {
        aboutSection.style.opacity = '1';
        aboutSection.style.transform = 'translateY(0)';
        aboutSection.style.transition = 'all 1s ease-out';
    }
});

