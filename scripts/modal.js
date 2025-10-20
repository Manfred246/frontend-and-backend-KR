document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const modal = new bootstrap.Modal(document.getElementById(`projectModal${projectId}`));
            modal.show();
        });
    });
});