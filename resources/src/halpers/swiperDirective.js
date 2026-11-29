// // swiperDirective.js
// function handleSwiperPagination(element) {
//
//     const htmlElement = document.querySelector('.swiper-pagination');
//
//         // Получаем текстовое содержимое элемента
//             const htmlContent = htmlElement.innerHTML;
//
//         // Разбиваем текст на фрагменты текста и теги
//             const fragments = htmlContent.split(/(<[^>]+>[^<]*<\/[^>]+>)/);
//
//         // Удаляем обратный слеш только из фрагментов текста
//             const modifiedFragments = fragments.map(fragment => {
//                 if (fragment.startsWith('<')) {
//                     // Это тег, оставляем его без изменений
//                     return fragment;
//                 } else {
//                     // Это текстовый фрагмент, удаляем обратный слеш
//                     return fragment.replace('/', '');
//                 }
//             });
//
//
//
//         // Объединяем фрагменты обратно в одну строку
//             const modifiedContent = modifiedFragments.join('');
//
//
//         // Заменяем текстовое содержимое элемента на модифицированную версию
//             htmlElement.innerHTML = modifiedContent;
//
//         // Получаем элементы с классами swiper-pagination-current и swiper-pagination-total
//             const currentElement = htmlElement.querySelector('.swiper-pagination-current');
//             const totalElement = htmlElement.querySelector('.swiper-pagination-total');
//
//         // Создаем новый элемент span
//             const newSpan = document.createElement('span');
//             newSpan.classList = 'swiper-pagination-curve'
//             newSpan.textContent = '';
//
//         // Вставляем новый span между currentElement и totalElement
//             currentElement.insertAdjacentElement('afterend', newSpan);
//
// }
//
// export const swiperDirective = {
//     mounted(el) {
//         handleSwiperPagination(el);
//     },
//     updated(el) {
//         handleSwiperPagination(el);
//     }
// };
