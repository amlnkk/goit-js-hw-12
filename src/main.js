import { getImagesByQuery } from './js/pixabay-api';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions';

// Описаний у документації
import iziToast from 'izitoast';
// Додатковий імпорт стилів
import 'izitoast/dist/css/iziToast.min.css';

let page = 1;
let query = '';
const perPage = 15;

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more');

form.addEventListener('submit', async e => {
  e.preventDefault();
  query = e.target.elements['search-text'].value.trim();
  page = 1;
  hideLoadMoreButton();

  if (!query) {
    iziToast.error({
      message: 'Please enter a search query!',
      position: 'topRight',
    });
    return;
  }

  clearGallery();
  showLoader();
  try {
    const data = await getImagesByQuery(query, page);

    if (data.hits.length === 0) {
      hideLoader();
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
      });
      return;
    }

      createGallery(data.hits);
      

    const totalPages = Math.ceil(data.totalHits / perPage);

    if (page >= totalPages) {
        hideLoadMoreButton();
       iziToast.info({
         message: "We're sorry, but you've reached the end of search results.",
         position: 'topRight',
       }); 
    } else {
      showLoadMoreButton();
    }
  } catch (error) {
    iziToast.error({
      message: 'Something went wrong. Please try again later.',
      position: 'topRight',
    });
  } finally {
      hideLoader();
  }
});

loadMoreBtn.addEventListener('click', async () => {
    page += 1;
    hideLoadMoreButton();
  showLoader();

  try {
    const data = await getImagesByQuery(query, page);

      createGallery(data.hits);
      
      const card = document.querySelector('.gallery-item');
      const cardHeight = card.getBoundingClientRect().height;

      window.scrollBy({
          top: cardHeight * 2,
          behavior: 'smooth',
      })

    const totalPages = Math.ceil(data.totalHits / perPage);

    if (page >= totalPages) {
      hideLoadMoreButton();
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight',
      });
    } else {
        showLoadMoreButton();
    }
    } catch (error) {
    iziToast.error({
      message: 'Something went wrong. Please try again later.',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
    
});
