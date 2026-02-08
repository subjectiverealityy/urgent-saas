import {c} from './console-log.js';
import { editableList } from './list-items.js';

// log whether the right side or left side was clicked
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

// load HTML list using JavaScript
let listHTML = '';
editableList.forEach((listItem) => {
  listHTML += `
    <li>
      ${listItem.value}
    </li>
  `
});
document.querySelector('.js-list').innerHTML = listHTML;