import {c} from './console-log.js';
import { listItems } from './list-items.js';


// GLOBAL VARIABLES AND INITIAL HTML RENDER


let currentPage = Number(localStorage.getItem('currentPage')) || 0;
const editableList = listItems;
const listItemsPerPage = 5;
const pageCount = Math.ceil(editableList.length / listItemsPerPage);
renderListItems();


// MAIN LOGIC


// log whether the right side or left side was clicked
// and cycle through pages in a loop when click event fires
document.querySelector('body')
  .addEventListener('pointerup', (event) => {
    const webpageWidth = window.innerWidth;
    const clickedPosition = event.clientX;
    const rightSideStart = 0.7 * webpageWidth;
    const leftSideEnd = 0.3 * webpageWidth;
    if (clickedPosition > rightSideStart) {
      changePage('nextPage');
      c(currentPage);
      renderListItems();
    } else if (clickedPosition < leftSideEnd) {
      changePage('previousPage');
      c(currentPage);
      renderListItems();
    }
    localStorage.setItem('currentPage', currentPage);
  });

// change page when arrow key is pressed
document.querySelector('body')
  .addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      changePage('nextPage');
      c(currentPage);
      renderListItems();
    } else if (event.key === 'ArrowLeft') {
      changePage('previousPage');
      c(currentPage);
      renderListItems();
    }
    localStorage.setItem('currentPage', currentPage); 
});


// FUNCTIONS


function changePage(nextPage) {
  if (nextPage === 'nextPage') {
    c('Right side clicked');
    currentPage ++;
    if (currentPage >= pageCount) {
      currentPage = 0;
    } 
  } else if (nextPage == 'previousPage') {
    c('Left side clicked');
    currentPage --;
      if (currentPage < 0) {
      currentPage = pageCount - 1;
    }
  }
}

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