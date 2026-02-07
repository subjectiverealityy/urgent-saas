import {c} from './console-log.js';

document.querySelector('body')
  .addEventListener('click', () => {
    const webpageWidth = window.innerWidth;
    c(webpageWidth);
  });