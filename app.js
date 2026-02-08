import {c} from './console-log.js';
import { editableList } from './list-items.js';

const pages = [0, 1, 2];
const initialPage = pages[0];
c(initialPage);

let currentPage = 0;
const pageCount = 3;


// log whether the right side or left side was clicked
// and cycle through pages in a loop when click event fires
document.querySelector('body')
  .addEventListener('click', (viewport) => {
    const webpageWidth = window.innerWidth;
    const clickedPosition = viewport.clientX;
    const rightSideStart = 0.7 * webpageWidth;
    const leftSideEnd = 0.3 * webpageWidth;
    if (clickedPosition > rightSideStart) {
      c('Right side clicked');
      currentPage ++;
      if (currentPage >= pageCount) {
        currentPage = 0;
      }
      c(currentPage);
    } else if (clickedPosition < leftSideEnd) {
      c('Left side clicked');
      currentPage --;
       if (currentPage < 0) {
        currentPage = pageCount - 1;
      }
      c(currentPage);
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