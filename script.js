document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // Mobile menu toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            // Note: For a fully functional mobile menu in a real app, 
            // we'd typically toggle classes. For this simplicity, 
            // we'll just show an alert or you can implement a slide-down menu.
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px 0';
                navLinks.style.boxShadow = '0 10px 10px rgba(0,0,0,0.1)';

                const links = navLinks.querySelectorAll('a');
                links.forEach(link => {
                    link.style.margin = '15px 0';
                    link.style.textAlign = 'center';
                });
            }
        });
    }

    // Add to cart buttons interaction
    const addBtns = document.querySelectorAll('.add-btn');
    addBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const originalText = this.innerText;
            this.innerText = 'Added!';
            this.style.backgroundColor = '#4CAF50';
            this.style.color = 'white';

            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 2000);
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // If mobile menu is open, close it
                if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
                    navLinks.style.display = 'none';
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Face Analyzer Logic
    const startCameraBtn = document.getElementById('startCameraBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const webcam = document.getElementById('webcam');
    const snapshot = document.getElementById('snapshot');
    const scanLine = document.querySelector('.scan-line');
    const cameraPlaceholder = document.getElementById('cameraPlaceholder');
    const analysisResults = document.getElementById('analysisResults');
    const skinToneResult = document.getElementById('skinToneResult');
    const faceShapeResult = document.getElementById('faceShapeResult');
    const recommendationsList = document.getElementById('recommendationsList');

    let stream = null;

    const mockAnalyses = [
        {
            skinTone: "Warm Olive",
            faceShape: "Oval",
            recs: [
                "Golden Peach Blush for a natural flush",
                "Warm Nude Lipstick (Matte finish)",
                "Champagne Gold Highlighter for cheekbones",
                "Neutral Earthy Eyeshadow Palette"
            ]
        },
        {
            skinTone: "Cool Fair",
            faceShape: "Heart",
            recs: [
                "Soft Pink Blush to soften angles",
                "Classic Blue-Red Lipstick",
                "Pearl and Silver Highlighter",
                "Cool-toned Taupe Eyeshadow Palette"
            ]
        },
        {
            skinTone: "Deep Rich (Neutral)",
            faceShape: "Square",
            recs: [
                "Deep Berry/Plum Blush",
                "Rich Burgundy or Glossy Nude Lipstick",
                "Bronze/Copper Highlighter",
                "Vibrant Jewel-toned Eyeshadow Palette"
            ]
        },
        {
            skinTone: "Medium Warm",
            faceShape: "Round",
            recs: [
                "Coral Blush applied slightly higher on cheekbones",
                "Terracotta or Brick Red Lipstick",
                "Warm Gold Highlighter",
                "Bronze & Coppery Eyeshadows"
            ]
        }
    ];

    if (startCameraBtn) {
        startCameraBtn.addEventListener('click', async () => {
            try {
                if (!stream) {
                    stream = await navigator.mediaDevices.getUserMedia({ video: true });
                    webcam.srcObject = stream;
                    cameraPlaceholder.style.display = 'none';
                    webcam.style.display = 'block';
                    snapshot.style.display = 'none';
                    startCameraBtn.style.display = 'none';
                    analyzeBtn.style.display = 'inline-block';
                    analysisResults.style.display = 'none';
                }
            } catch (err) {
                console.error("Error accessing camera: ", err);
                alert("Could not access camera. Please make sure permissions are granted.");
            }
        });
    }

    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', () => {
            // Capture image
            const context = snapshot.getContext('2d');
            snapshot.width = webcam.videoWidth;
            snapshot.height = webcam.videoHeight;
            context.drawImage(webcam, 0, 0, snapshot.width, snapshot.height);

            // Switch view
            webcam.style.display = 'none';
            snapshot.style.display = 'block';
            analyzeBtn.style.display = 'none';

            // Start scanning effect
            scanLine.style.display = 'block';

            // Stop camera stream
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                stream = null;
            }

            // Simulate analysis time
            setTimeout(() => {
                scanLine.style.display = 'none';

                // Pick a random mock result
                const result = mockAnalyses[Math.floor(Math.random() * mockAnalyses.length)];

                // Populate results
                skinToneResult.textContent = result.skinTone;
                faceShapeResult.textContent = result.faceShape;

                recommendationsList.innerHTML = '';
                result.recs.forEach(rec => {
                    const li = document.createElement('li');
                    li.textContent = rec;
                    recommendationsList.appendChild(li);
                });

                analysisResults.style.display = 'block';

                // Reset button
                startCameraBtn.textContent = "Try Again";
                startCameraBtn.style.display = 'inline-block';
            }, 3000);
        });
    }
});
