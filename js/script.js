// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Cloud simulation button
document.getElementById('cloudBtn').addEventListener('click', function() {
    const servers = document.querySelectorAll('.cloud-server');
    servers.forEach(server => {
        server.classList.add('scaling');
        setTimeout(() => server.classList.remove('scaling'), 500);
    });
    alert('Cloud simulation launched! Servers are scaling...');
});

// Service card interactions
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const service = this.id;
        let description = '';
        switch(service) {
            case 'iaas':
                description = 'Infrastructure as a Service: Virtual machines, storage, and networking resources on-demand.';
                break;
            case 'paas':
                description = 'Platform as a Service: Development platforms and tools hosted in the cloud.';
                break;
            case 'saas':
                description = 'Software as a Service: Ready-to-use software applications delivered over the internet.';
                break;
        }
        alert(description);
    });
});

// Load simulation
let loadLevel = 0;
document.getElementById('loadBtn').addEventListener('click', function() {
    loadLevel = Math.min(loadLevel + 20, 100);
    document.getElementById('loadLevel').textContent = loadLevel + '%';

    const servers = document.querySelectorAll('.cloud-server');
    if (loadLevel > 70) {
        servers.forEach(server => server.classList.add('load-high'));
    } else {
        servers.forEach(server => server.classList.remove('load-high'));
    }

    if (loadLevel >= 100) {
        alert('Maximum load reached! Auto-scaling initiated.');
        loadLevel = 0;
        document.getElementById('loadLevel').textContent = '0%';
        servers.forEach(server => server.classList.remove('load-high'));
    }
});

// Scale resources
document.getElementById('scaleBtn').addEventListener('click', function() {
    const servers = document.querySelectorAll('.cloud-server');
    servers.forEach(server => {
        server.style.transform = 'scale(1.2)';
        setTimeout(() => server.style.transform = '', 1000);
    });
    alert('Resources scaled! Additional servers provisioned.');
});

// Modal functionality
const modal = document.getElementById('modal');
const modalBtn = document.getElementById('modalBtn');
const closeBtn = document.getElementsByClassName('close')[0];

modalBtn.addEventListener('click', function() {
    modal.style.display = 'block';
});

closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Form submission with cloud service selection
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const serviceType = document.getElementById('serviceType').value;
    if (!serviceType) {
        alert('Please select a cloud service type.');
        return;
    }
    alert(`Thank you for your interest in ${serviceType.toUpperCase()}! Our cloud experts will contact you soon. (This is a demo - no actual submission)`);
    this.reset();
});

// Add scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = '0s';
            entry.target.style.animationFillMode = 'forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Floating animation for service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.animation = `float 4s ease-in-out infinite`;
    card.style.animationDelay = `${index * 0.5}s`;
});

// Particle effect for cloud simulation
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.id = 'particles';
    particlesContainer.style.position = 'fixed';
    particlesContainer.style.top = '0';
    particlesContainer.style.left = '0';
    particlesContainer.style.width = '100%';
    particlesContainer.style.height = '100%';
    particlesContainer.style.pointerEvents = 'none';
    particlesContainer.style.zIndex = '1';
    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 5}s linear infinite`;
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Add CSS for particles
const particleStyle = document.createElement('style');
particleStyle.textContent = `
@keyframes float {
    0% { transform: translateY(0px) rotate(0deg); }
    100% { transform: translateY(-100vh) rotate(360deg); }
}
`;
document.head.appendChild(particleStyle);