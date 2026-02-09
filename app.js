import {c} from './console-log.js';
import { listItems } from './list-items.js';

let currentPage = Number(localStorage.getItem('currentPage')) || 0;
const editableList = listItems;
const listItemsPerPage = 5;
const pageCount = Math.ceil(editableList.length / listItemsPerPage);
renderListItems();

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
    localStorage.setItem('currentPage', currentPage);
  });

  

function renderListItems() {
  // render fixed number of list items per page
  // and load HTML list using JavaScript
  const startIndex = currentPage * listItemsPerPage;
  const endIndex = startIndex + listItemsPerPage - 1;
  let listHTML = '';
  const currentPageListItems = editableList.slice(startIndex, endIndex + 1);
  currentPageListItems.forEach((listItem) => {
    listHTML += `
      <li>
        ${listItem.value}
      </li>
    `
  });
  document.querySelector('.js-list').innerHTML = listHTML;
}