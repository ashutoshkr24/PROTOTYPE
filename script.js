const alertsData = [
    { id: 'EV-102', type: 'Traffic', loc: 'Sector 7, Ave 4', time: '10:02:44', priority: 'medium', desc: 'Unexpected congestion detected.' },
    { id: 'EV-103', type: 'Security', loc: 'Central Station', time: '10:05:12', priority: 'high', desc: 'Unattended baggage identified.' },
    { id: 'EV-104', type: 'Crowd', loc: 'City Plaza', time: '10:08:30', priority: 'medium', desc: 'Crowd density exceeded threshold.' }
];
const camsData = [
    { id: 'CAM-01', location: 'Plaza North' },
    { id: 'CAM-04', location: 'Main St. Inte' },
    { id: 'CAM-09', location: 'Subway Entry' },
    { id: 'CAM-12', location: 'Park West' }
];
// DOM Elements
const alertsList = document.getElementById('alerts-list');
const videoGrid = document.getElementById('video-grid');
const mapViewport = document.getElementById('map-viewport');
const modal = document.getElementById('event-modal');
const closeModal = document.querySelector('.close-modal');
// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderAlerts();
    renderFeeds();
    initMapSimulation();
    startLiveUpdates();
    setupModal();
});
// Render Alerts
function renderAlerts() {
    alertsList.innerHTML = '';
    alertsData.forEach(alert => {
        const item = document.createElement('div');
        item.className = `alert-item priority-${alert.priority}`;
        item.onclick = () => openModal(alert);
        item.innerHTML = `
            <div class="alert-header">
                <span class="alert-type">${alert.type}</span>
                <span class="alert-time">${alert.time}</span>
            </div>
            <div class="alert-title">${alert.desc}</div>
            <div class="alert-loc"><i class="ri-map-pin-line"></i> ${alert.loc}</div>
        `;
        alertsList.prepend(item);
    });
}
// Render Video Feeds (Mock)
function renderFeeds() {
    videoGrid.innerHTML = '';
    camsData.forEach((cam, index) => {
        const card = document.createElement('div');
        card.className = 'feed-card';
        // Using a gradient placeholder or a placeholder image service if actual AI gen not available immediately
        // For aesthetics, we simulates a dark blurry feed
        card.innerHTML = `
            <div style="width:100%; height:100%; background: linear-gradient(45deg, #111, #222); display:flex; justify-content:center; align-items:center; color:#333;">
                <i class="ri-camera-off-line" style="font-size:2rem;"></i>
            </div>
            <div class="feed-overlay">
                <div class="cam-id">${cam.id} | ${cam.location}</div>
                <div class="cam-status"><span class="rec-dot"></span> LIVE</div>
            </div>
            <div style="position:absolute; bottom:5px; left:5px; font-size:0.6rem; color: #42f5aa; background: rgba(0,0,0,0.7); padding: 2px 4px; border-radius:3px;">
                <i class="ri-eye-off-line"></i> Privacy Mask On
            </div>
        `;
        videoGrid.appendChild(card);
    });
}
// Map Simulation
function initMapSimulation() {
    // Generate random hotspots
    for (let i = 0; i < 30; i++) {
        createHotspot();
    }
}
function createHotspot() {
    const spot = document.createElement('div');
    spot.style.position = 'absolute';
    spot.style.left = Math.random() * 100 + '%';
    spot.style.top = Math.random() * 100 + '%';
    spot.style.width = '6px';
    spot.style.height = '6px';
    spot.style.borderRadius = '50%';
    spot.style.background = Math.random() > 0.9 ? '#ff2a6d' : '#00f2ea';
    spot.style.boxShadow = `0 0 10px ${spot.style.background}`;
    spot.style.opacity = Math.random() * 0.5 + 0.3;
    spot.className = 'map-hotspot';
    // Animate
    spot.animate([
        { opacity: 0.3, transform: 'scale(1)' },
        { opacity: 1, transform: 'scale(1.5)' },
        { opacity: 0.3, transform: 'scale(1)' }
    ], {
        duration: 2000 + Math.random() * 3000,
        iterations: Infinity
    });
    mapViewport.querySelector('.map-placeholder').appendChild(spot);
}
// Live Updates Simulation
function startLiveUpdates() {
    setInterval(() => {
        // 10% chance to generate new alert
        if (Math.random() > 0.85) {
            const types = ['Traffic', 'Security', 'Health', 'Infrastructure'];
            const locs = ['Sector 5', 'Main Bridge', 'Plaza East', 'Metro Hub'];
            const descs = ['Vehicle breakdown detected', 'Unusual movement pattern', 'Smoke sensor triggered', 'Crowd surge detected'];
            const newAlert = {
                id: 'EV-' + Math.floor(Math.random() * 1000),
                type: types[Math.floor(Math.random() * types.length)],
                loc: locs[Math.floor(Math.random() * locs.length)],
                time: new Date().toLocaleTimeString(),
                priority: Math.random() > 0.7 ? 'high' : 'medium',
                desc: descs[Math.floor(Math.random() * descs.length)]
            };
            alertsData.push(newAlert);
            if (alertsData.length > 20) alertsData.shift(); // Keep list manageable
            renderAlerts();
            // Flash status
            const statusText = document.querySelector('.status-text');
            const originalText = statusText.innerText;
            statusText.innerText = "ALERT DETECTED - ANALYZING...";
            statusText.style.color = "#ff2a6d";
            setTimeout(() => {
                statusText.innerText = originalText;
                statusText.style.color = "";
            }, 3000);
        }
    }, 2000);
}
// Modal Logic
function setupModal() {
    closeModal.onclick = () => {
        modal.classList.add('hidden');
    };
    window.onclick = (e) => {
        if (e.target == modal) {
            modal.classList.add('hidden');
        }
    };
}
function openModal(alert) {
    document.getElementById('modal-title').innerText = `Details: ${alert.id}`;
    const modalBody = modal.querySelector('.event-details');
    modalBody.innerHTML = `
        <p><strong>Type:</strong> ${alert.type} / Analysis Pending</p>
        <p><strong>Location:</strong> ${alert.loc}</p>
        <p><strong>Time:</strong> ${alert.time}</p>
        <p><strong>Description:</strong> ${alert.desc}</p>
        <p><strong>Confidence High:</strong> 89%</p>
        <div class="tags">
            <span class="tag">${alert.type}</span>
            <span class="tag ${alert.priority === 'high' ? 'critical' : ''}">${alert.priority.toUpperCase()} Priority</span>
        </div>
    `;
    modal.classList.remove('hidden');
}
