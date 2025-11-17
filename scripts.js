window.addEventListener('DOMContentLoaded', event => {
    // 側邊導覽滾動監控
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, { target: '#sideNav', rootMargin: '0px 0px -40%' });
    }

    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(document.querySelectorAll('#navbarResponsive .nav-link'));
    responsiveNavItems.map(item => {
        item.addEventListener('click', () => {
            if(window.getComputedStyle(navbarToggler).display !== 'none') navbarToggler.click();
        });
    });

    // 進度條動畫
    const progressBars = document.querySelectorAll('.progress-bar');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                const bar = entry.target;
                bar.style.width = bar.getAttribute('data-width');
                observer.unobserve(bar);
            }
        });
    }, {threshold: 0.5});
    progressBars.forEach(bar => observer.observe(bar));
});
