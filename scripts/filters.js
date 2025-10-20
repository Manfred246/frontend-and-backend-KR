document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {            
            filterButtons.forEach(btn => btn.classList.remove('active'));            
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
                        
            projectCards.forEach(card => {
                if (filter === 'all') {
                    card.classList.remove('project-hidden');
                } else {
                    const techs = card.getAttribute('data-tech').split(' ');
                    if (techs.includes(filter)) {
                        card.classList.remove('project-hidden');
                    } else {
                        card.classList.add('project-hidden');
                    }
                }
            });
        });
    });
});