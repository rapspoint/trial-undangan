// --- Get Guest Name from URL Parameter ---
document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    let guestName = urlParams.get('to');
    
    if (guestName) {
        // Replace '+' or '%20' with space and decode
        guestName = decodeURIComponent(guestName.replace(/\+/g, ' '));
        document.getElementById('guest-name').innerText = guestName;
    } else {
        document.getElementById('guest-name').innerText = "Bapak/Ibu/Saudara/i";
    }
});

// --- Open Invitation Logic ---
const openBtn = document.getElementById('open-btn');
const cover = document.getElementById('cover');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicControl = document.getElementById('music-control');

openBtn.addEventListener('click', () => {
    // Hide cover
    cover.classList.add('open');
    // Show main content
    mainContent.classList.remove('hidden');
    // Play music
    bgMusic.play();
    
    // Enable scroll (if we had overflow: hidden on body)
    document.body.style.overflowY = 'auto';
    
    // Remove cover from DOM after animation to prevent blocking
    setTimeout(() => {
        cover.style.display = 'none';
    }, 1000);
});

// --- Music Control Logic ---
musicControl.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicControl.classList.remove('paused');
        musicControl.innerHTML = '<i class="fa-solid fa-music"></i>';
    } else {
        bgMusic.pause();
        musicControl.classList.add('paused');
        musicControl.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    }
});

// --- Copy to Clipboard ---
function copyToClipboard(elementId) {
    const text = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        alert("Nomor rekening berhasil disalin: " + text);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// --- Background Slideshow & Gallery Images ---
const images = [
    "https://blogger.googleusercontent.com/img/a/AVvXsEi1-FAabcP92101deYtRedjmIyg9_KCRAa1vQRno_dcdjWEoBzmn2-B3JqxicLPLfZuyWkMU3yM0xqpKS1R7j29r7Gn786yLQdlM5EIkBdo-FEicEj-bLN5maeun6SbFZmOxMMePsSzXWPo-lCN0MpEcXSHiL-1Yl8iyCfHhoDojw-RhwSQcUnlkJyWE7W5",
    "https://blogger.googleusercontent.com/img/a/AVvXsEgDSV6WiU1DrPqOlFNEWWVb10y50_ccFxw0wrhpvjtAMp738SUzIneTKii6GdD2bkBjpZNl8mNKazkosmuqs92sDC4Ik6LRpMowK09uSI1DBZZ1WpWaH47OWK6WGoag-RLHl1G2fu9A3WYagUZin5jW4_xYjosiwSizY5q88qabCsyVFeMFgBOYvczHP7wK",
    "https://blogger.googleusercontent.com/img/a/AVvXsEgOh7UHuJq7aoJgXxKc80VAOQYIGtes3FgO2X6CmgryT6ztRzx3ZHDhYxVe5UN1lG0fwq4WQftlYt0XwWq3sOTpkSRsJJWFWl6MvLmIxAKtMvwaGaigtsz3wLn-x5xT89sKMShJ8k8G7YCgVl7Ze9bXyl14bFlcUz6Yj_qO7G3Hh5S0o4maqkfTB0k-wmBF",
    "https://blogger.googleusercontent.com/img/a/AVvXsEgGWReeP7OD3KAP617m0PMuaSpFlbvF_Y0b7JK7-12ntdBDol9jbHLxfTlaZtwh-qd8IkFBtYW1ayun6g0q_-qLmAjpmFpKpS3z_bF0lLdkU1e5biYLRkT2d2ms_b9M81xkWuuhCl1laYyvmS22n5AzdyJsvHbIehEu0__A5d6iHBBU3fWrp943fYqs1Aqh",
    "https://blogger.googleusercontent.com/img/a/AVvXsEihhGi2eQHLxrn5UeHfHt7XrB-OuJiZaiVsPNtA1e1eQ_kKU5774TqNXW-X7IWe8woR50PR_t8D2vd-aVJm98y4yJUzRbwhQLbFim6SnnfBU2pDJ2cVN-O0GmLvhAxlVNF6F6ABpQT9s7kfQldrTX7kSjLEFek5SFe9S54n0HxbFODZOy9F1FS31gtf4iqN",
    "https://blogger.googleusercontent.com/img/a/AVvXsEgUgyDANj0fqAfZFVSbi6kBaDimTXBDSGHg4OZaf9tLVSYLgW01vm5JJxZieARuGeF76dbuQERQd31NCbCF7d9yxuOnKoYPTa6txRHn5mWTa46wWLBxTn7H6qT-YiWtAIylUqJ8RlNMuJBB6SOyuFYrnjIa5Sh5_O_06A_F_rE-otp05RZpF5L_ooKK3nFS",
    "https://blogger.googleusercontent.com/img/a/AVvXsEh5izrSy2HduQFThFhtsyi7Y0wpyir_ElrnH5Q76sW7g2W6O7uMTqKV1x0dxqSvh9IzNvO7Yux9wgQ0ODoXQKpNL8cDtrixOgilAzJqED__khZNKvYGNR8pp2zNzXJbzqKqeAGw2Vj8trjYLfNfc5NgTiJAcUZa_CqC37495Bn0EmZSBuwrnfwYSwTYPyoN",
    "https://blogger.googleusercontent.com/img/a/AVvXsEif1O_7Fn6Zh7W6ymJa2_k4R7LQ1VtLbbdoxgnMaSrHfeI5HCSLGglyUIlU_0cw7aJUYOqQCQeJM-8Mjj6lSBU_jz7lXGAtud9v6LjDTMwn19FavMtARmE5ZRUznbuGQNzyVi2rJSEEqrxe0zR1MzMdlObZ_KqXm_HzJeoYvgTTx-_NEXikONaQg3NKwiLX"
];

// 1. Cover & Hero Background Slideshow
const coverBg = document.getElementById('cover-slideshow');
const heroBg = document.getElementById('hero-slideshow');
let currentBgIndex = 0;

function changeBackground() {
    coverBg.style.backgroundImage = `url('${images[currentBgIndex]}')`;
    heroBg.style.backgroundImage = `url('${images[currentBgIndex]}')`;
    currentBgIndex = (currentBgIndex + 1) % images.length;
}
changeBackground(); // Initial call
setInterval(changeBackground, 4000); // Change every 4 seconds

// 2. Gallery Auto-Fade Logic (3 Slots)
const slot1 = document.getElementById('slot-1');
const slot2 = document.getElementById('slot-2');
const slot3 = document.getElementById('slot-3');

// Initialize random different images for gallery
let galIndex1 = 0;
let galIndex2 = 1;
let galIndex3 = 2;

function updateGallerySlot(slot, index) {
    slot.style.backgroundImage = `url('${images[index]}')`;
}

updateGallerySlot(slot1, galIndex1);
updateGallerySlot(slot2, galIndex2);
updateGallerySlot(slot3, galIndex3);

setInterval(() => {
    galIndex1 = (galIndex1 + 3) % images.length;
    updateGallerySlot(slot1, galIndex1);
}, 3000); // Change slot 1 every 3s

setInterval(() => {
    galIndex2 = (galIndex2 + 3) % images.length;
    updateGallerySlot(slot2, galIndex2);
}, 4000); // Change slot 2 every 4s

setInterval(() => {
    galIndex3 = (galIndex3 + 3) % images.length;
    updateGallerySlot(slot3, galIndex3);
}, 5000); // Change slot 3 every 5s

// Prevent body scroll initially
document.body.style.overflowY = 'hidden';
