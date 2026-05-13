// src/main.js
import { initModal } from './js/modal.js';
import './js/cookies.js';
import { releaseAnimation } from './js/release-animation.js';
import "./style/style.scss";

// to initialize all the necessary components when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initModal();
    releaseAnimation();
});