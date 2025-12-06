document.addEventListener('DOMContentLoaded', function() {

    
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.image-thumbnails .thumb');

    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                
                thumbnails.forEach(t => t.classList.remove('active'));
                
                this.classList.add('active');
                
                mainImage.src = this.src;
                mainImage.alt = this.alt;
            });
        });
    }

    
    const filterForm = document.getElementById('filter-form');
    const propertyCards = document.querySelectorAll('#property-grid .property-card');

    if (filterForm && propertyCards.length > 0) {
        filterForm.addEventListener('change', function() {
            const locationFilter = document.getElementById('location-filter').value;
            const typeFilter = document.getElementById('type-filter').value;
            const statusFilter = document.getElementById('status-filter').value;

            propertyCards.forEach(card => {
                const cardLocation = card.dataset.location;
                const cardType = card.dataset.type;
                const cardStatus = card.dataset.status;

                
                const locationMatch = locationFilter === 'all' || cardLocation === locationFilter;
                const typeMatch = typeFilter === 'all' || cardType === typeFilter;
                const statusMatch = statusFilter === 'all' || cardStatus === statusFilter;

                if (locationMatch && typeMatch && statusMatch) {
                    card.style.display = 'block'; 
                } else {
                    card.style.display = 'none'; 
                }
            });
        });
    }
});