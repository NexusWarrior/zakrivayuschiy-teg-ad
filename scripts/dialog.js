const saveDialog = document.querySelector('.save-dialog');
const saveButton = document.querySelector('.save-button');

/* Нативный диалог запирает фокус, закрывается по Escape и возвращает фокус на кнопку. */
saveButton.addEventListener('click', () => saveDialog.showModal());
