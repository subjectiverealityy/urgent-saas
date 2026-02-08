import {c} from './console-log.js';
import { editableList } from './list-items.js';

let currentPage = 0;
renderListItems();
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
      renderListItems();
    } else if (clickedPosition < leftSideEnd) {
      c('Left side clicked');
      currentPage --;
       if (currentPage < 0) {
        currentPage = pageCount - 1;
      }
      c(currentPage);
      renderListItems();
    }
  });

function renderListItems() {
  // render fixed number of list items per page
  const listItemsPerPageCount = 5;
  const startIndex = currentPage * listItemsPerPageCount;
  const endIndex = startIndex + listItemsPerPageCount - 1;

  // load HTML list using JavaScript
  // and log when there are no list items on the current page
  let listHTML = '';
  const currentPageListItems = editableList.slice(startIndex, endIndex + 1);
  if (currentPageListItems.every(listItem => listItem === '')) {
    console.log('There are no list items on the current page.');
  }
  currentPageListItems.forEach((listItem) => {
    listHTML += `
      <li>
        ${listItem.value}
      </li>
    `
  });
  document.querySelector('.js-list').innerHTML = listHTML;
}