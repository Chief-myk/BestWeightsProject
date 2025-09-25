 const hoverTarget = document.getElementById('hover-target');
    const hoverBox = document.getElementById('hover-box');

    if (window.innerWidth >= 640) {
        hoverTarget.addEventListener('mouseenter', () => {
            hoverBox.classList.remove('opacity-0', 'pointer-events-none');
            hoverBox.classList.add('opacity-100');
        });

        hoverTarget.addEventListener('mouseleave', () => {
            hoverBox.classList.add('opacity-0', 'pointer-events-none');
            hoverBox.classList.remove('opacity-100');
        });
    }