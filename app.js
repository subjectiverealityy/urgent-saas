import {c} from './console-log.js';

document.querySelector('body')
  .addEventListener('click', (viewport) => {
    const webpageWidth = window.innerWidth;
    const clickedPosition = viewport.clientX;
    const rightSideStart = 0.7 * webpageWidth;
    const leftSideEnd = 0.3 * webpageWidth;
    if (clickedPosition > rightSideStart) {
      c('Right side clicked');
    } else if (clickedPosition < leftSideEnd) {
      c('Left side clicked');
    }
  });