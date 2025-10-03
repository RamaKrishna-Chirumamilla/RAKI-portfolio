const projects = [
  { 
    title: "Blood Bank Management System", 
    description: "MERN-based system with donor registration, inventory tracking, and recipient requests. Tools: ReactJS, MongoDB, ExpressJS, NodeJS, CSS.", 
    image: "https://via.placeholder.com/400x250?text=Blood+Bank", 
    github_link: "https://github.com/RamaKrishna-Chirumamilla/BloodBank-MERN-Raki" 
  },
  { 
    title: "Image Sharpening Detection", 
    description: "Applied digital image processing techniques for sharpened image detection across datasets. Tools: Python, NumPy, OpenCV.", 
    image: "https://via.placeholder.com/400x250?text=Image+Sharpening", 
    github_link: "#" 
  },
  { 
    title: "Pulse Rate Detection Using IoT", 
    description: "Built a pulse rate monitoring system using Arduino and sensors with real-time monitoring.", 
    image: "https://via.placeholder.com/400x250?text=Pulse+Rate+IoT", 
    github_link: "#" 
  }
];

const gallery = document.getElementById('project-gallery');
function renderProjects() {
  gallery.innerHTML = projects.map(project => `
    <div class="col-md-6 col-lg-4">
      <div class="card shadow-sm h-100">
        <img src="${project.image}" class="card-img-top" alt="${project.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${project.title}</h5>
          <p class="card-text">${project.description}</p>
          <a href="${project.github_link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary mt-auto">
            <i class="bi bi-github me-2"></i>View Code
          </a>
        </div>
      </div>
    </div>
  `).join('');
}
document.addEventListener('DOMContentLoaded', renderProjects);

const certifications = [
  {
    title: "Problem Solving - HackerRank",
    description: "Certified for strong problem-solving skills in algorithms.",
    image: "https://via.placeholder.com/400x250?text=HackerRank"
  },
  {
    title: "Data Structures Using C - Coursera",
    description: "Completed course on DSA in C programming.",
    image: "https://via.placeholder.com/400x250?text=Coursera+DSA"
  },
  {
    title: "AI/ML - Eduskills",
    description: "Hands-on training in artificial intelligence and machine learning.",
    image: "https://via.placeholder.com/400x250?text=AI+ML+Eduskills"
  },
  {
    title: "Digital Skills: AI - FutureLearn",
    description: "AI digital skills program by Accenture.",
    image: "https://via.placeholder.com/400x250?text=FutureLearn+AI"
  }
];

const certGallery = document.getElementById('cert-gallery');
function renderCertifications() {
  certGallery.innerHTML = certifications.map(cert => `
    <div class="col-md-6 col-lg-4">
      <div class="card shadow-sm h-100">
        <img src="${cert.image}" class="card-img-top" alt="${cert.title}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${cert.title}</h5>
          <p class="card-text">${cert.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}
document.addEventListener('DOMContentLoaded', renderCertifications);
