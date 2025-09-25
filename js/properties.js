document.addEventListener('DOMContentLoaded', function() {
    // Fetch properties data
    fetch('properties.json')
        .then(response => response.json())
        .then(data => {
            const properties = data.properties;
            
            // Initialize properties on index page
            if (document.getElementById('recent-projects')) {
                displayRecentProjects(properties);
                setupProjectFilters(properties);
            }
            
            // Initialize properties on properties page
            if (document.getElementById('properties-container')) {
                setupPropertiesPage(properties);
            }
        })
        .catch(error => console.error('Error loading properties:', error));
});

// Function to display recent projects on index page
function displayRecentProjects(properties) {
    const container = document.getElementById('recent-projects');
    const projectsToShow = properties.slice(0, 3); // Show only 3 recent projects
    
    container.innerHTML = '';
    
    projectsToShow.forEach(property => {
        const projectCard = createProjectCard(property);
        container.appendChild(projectCard);
    });
}

// Function to create a project card for the index page
function createProjectCard(property) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.status = property.status;
    
    card.innerHTML = `
        <div class="project-image">
            <img src="${property.images.exterior}" alt="${property.title}">
            <div class="project-status ${property.status}">${property.status === 'completed' ? 'Completed' : 'Ongoing'}</div>
        </div>
        <div class="project-info">
            <h3>${property.title}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
            <div class="project-price">${property.type === 'sale' ? `$${property.price.toLocaleString()}` : `$${property.price.toLocaleString()}/month`}</div>
            <div class="project-progress">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${property.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${property.progress}%"></div>
                </div>
            </div>
            <a href="properties.html?id=${property.id}" class="btn btn-primary">View Details</a>
        </div>
    `;
    
    return card;
}

// Function to setup project filters on index page
function setupProjectFilters(properties) {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.dataset.filter;
            const container = document.getElementById('recent-projects');
            
            // Filter properties
            let filteredProperties = properties;
            if (filter !== 'all') {
                filteredProperties = properties.filter(property => property.status === filter);
            }
            
            // Display filtered properties (limit to 3)
            container.innerHTML = '';
            const projectsToShow = filteredProperties.slice(0, 3);
            
            projectsToShow.forEach(property => {
                const projectCard = createProjectCard(property);
                container.appendChild(projectCard);
            });
        });
    });
}

// Function to setup the properties page
function setupPropertiesPage(properties) {
    const container = document.getElementById('properties-container');
    const paginationContainer = document.getElementById('pagination');
    
    // Get filter and sort values from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const statusFilter = urlParams.get('status') || 'all';
    const typeFilter = urlParams.get('type') || 'all';
    const sortBy = urlParams.get('sort') || 'default';
    const page = parseInt(urlParams.get('page')) || 1;
    
    // Filter properties
    let filteredProperties = properties;
    if (statusFilter !== 'all') {
        filteredProperties = filteredProperties.filter(property => property.status === statusFilter);
    }
    if (typeFilter !== 'all') {
        filteredProperties = filteredProperties.filter(property => property.type === typeFilter);
    }
    
    // Sort properties
    if (sortBy === 'price-low') {
        filteredProperties.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filteredProperties.sort((a, b) => b.price - a.price);
    }
    
    // Setup pagination
    const propertiesPerPage = 6;
    const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
    const startIndex = (page - 1) * propertiesPerPage;
    const endIndex = startIndex + propertiesPerPage;
    const paginatedProperties = filteredProperties.slice(startIndex, endIndex);
    
    // Display properties
    container.innerHTML = '';
    paginatedProperties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        container.appendChild(propertyCard);
    });
    
    // Display pagination
    displayPagination(paginationContainer, totalPages, page, statusFilter, typeFilter, sortBy);
    
    // Setup filter and sort event listeners
    setupPropertyFilters();
    setupPropertySort();
}

// Function to create a property card for the properties page
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.dataset.type = property.type;
    card.dataset.price = property.price;
    
    card.innerHTML = `
        <div class="property-image">
            <img src="${property.images.exterior}" alt="${property.title}">
            <div class="property-status ${property.status}">${property.status === 'completed' ? 'Completed' : 'Ongoing'}</div>
        </div>
        <div class="property-info">
            <h3>${property.title}</h3>
            <p><i class="fas fa-map-marker-alt"></i> ${property.location}</p>
            <div class="property-price">${property.type === 'sale' ? `$${property.price.toLocaleString()}` : `$${property.price.toLocaleString()}/month`}</div>
            <div class="property-progress">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${property.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${property.progress}%"></div>
                </div>
            </div>
            <div class="property-features">
                <span><i class="fas fa-bed"></i> ${property.features.bedrooms} Beds</span>
                <span><i class="fas fa-bath"></i> ${property.features.bathrooms} Baths</span>
                <span><i class="fas fa-ruler-combined"></i> ${property.features.area}</span>
            </div>
            <a href="property-detail.html?id=${property.id}" class="btn btn-primary">View Details</a>
        </div>
    `;
    
    return card;
}

// Function to display pagination
function displayPagination(container, totalPages, currentPage, statusFilter, typeFilter, sortBy) {
    container.innerHTML = '';
    
    // Previous button
    const prevButton = document.createElement('button');
    prevButton.className = 'pagination-btn';
    prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevButton.disabled = currentPage === 1;
    
    prevButton.addEventListener('click', () => {
        if (currentPage > 1) {
            navigateToPage(currentPage - 1, statusFilter, typeFilter, sortBy);
        }
    });
    
    container.appendChild(prevButton);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageButton = document.createElement('button');
        pageButton.className = 'pagination-btn';
        pageButton.textContent = i;
        
        if (i === currentPage) {
            pageButton.classList.add('active');
        }
        
        pageButton.addEventListener('click', () => {
            navigateToPage(i, statusFilter, typeFilter, sortBy);
        });
        
        container.appendChild(pageButton);
    }
    
    // Next button
    const nextButton = document.createElement('button');
    nextButton.className = 'pagination-btn';
    nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextButton.disabled = currentPage === totalPages;
    
    nextButton.addEventListener('click', () => {
        if (currentPage < totalPages) {
            navigateToPage(currentPage + 1, statusFilter, typeFilter, sortBy);
        }
    });
    
    container.appendChild(nextButton);
}

// Function to navigate to a specific page
function navigateToPage(page, statusFilter, typeFilter, sortBy) {
    const url = new URL(window.location);
    url.searchParams.set('page', page);
    
    if (statusFilter) {
        url.searchParams.set('status', statusFilter);
    }
    
    if (typeFilter) {
        url.searchParams.set('type', typeFilter);
    }
    
    if (sortBy) {
        url.searchParams.set('sort', sortBy);
    }
    
    window.location.href = url.toString();
}

// Function to setup property filters
function setupPropertyFilters() {
    const statusFilter = document.getElementById('property-status');
    const typeFilter = document.getElementById('property-type');
    
    if (statusFilter) {
        statusFilter.addEventListener('change', () => {
            applyFilters();
        });
    }
    
    if (typeFilter) {
        typeFilter.addEventListener('change', () => {
            applyFilters();
        });
    }
}

// Function to setup property sort
function setupPropertySort() {
    const sortBy = document.getElementById('sort-by');
    
    if (sortBy) {
        sortBy.addEventListener('change', () => {
            applyFilters();
        });
    }
}

// Function to apply filters and sort
function applyFilters() {
    const statusFilter = document.getElementById('property-status').value;
    const typeFilter = document.getElementById('property-type').value;
    const sortBy = document.getElementById('sort-by').value;
    
    const url = new URL(window.location);
    
    if (statusFilter !== 'all') {
        url.searchParams.set('status', statusFilter);
    } else {
        url.searchParams.delete('status');
    }
    
    if (typeFilter !== 'all') {
        url.searchParams.set('type', typeFilter);
    } else {
        url.searchParams.delete('type');
    }
    
    if (sortBy !== 'default') {
        url.searchParams.set('sort', sortBy);
    } else {
        url.searchParams.delete('sort');
    }
    
    // Reset to page 1 when filters change
    url.searchParams.set('page', 1);
    
    window.location.href = url.toString();
}