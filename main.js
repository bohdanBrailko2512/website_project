

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. LOCALSTORAGE (Інфо про систему) ---
    const systemInfo = navigator.userAgent; // Отримуємо дані про браузер/ОС
    localStorage.setItem('os_info', systemInfo); // Зберігаємо в пам'ять
    
    const footer = document.querySelector('footer');
    if (footer) {
        footer.innerHTML += `<div style="margin-top:10px; font-size: 0.8em; color: gray;">
            Збережено в LocalStorage: ${localStorage.getItem('os_info')}
        </div>`;
    }

    // --- 2. ДИНАМІЧНИЙ ВМІСТ (JSONPlaceholder) ---
    const myVariant = 1; // ТУТ ПОСТАВ СВІЙ НОМЕР ВАРІАНТУ
    const commentsContainer = document.getElementById('comments-container');

    fetch(`https://jsonplaceholder.typicode.com/posts/${myVariant}/comments`)
        .then(response => response.json())
        .then(comments => {
            if (commentsContainer) {
                comments.forEach(comment => {
                    const commentHtml = `
                        <div class="comment-item" style="border-bottom: 1px solid #ccc; padding: 10px;">
                            <strong>${comment.name}</strong> (${comment.email})
                            <p>${comment.body}</p>
                        </div>`;
                    commentsContainer.insertAdjacentHTML('beforeend', commentHtml);
                });
            }
        })
        .catch(error => console.error('Помилка завантаження коментарів:', error));

    // --- 3. МОДАЛЬНЕ ВІКНО ТА ТАЙМЕР (1 хвилина) ---
    const modal = document.getElementById('feedback-modal');
    
    setTimeout(() => {
        if (modal) {
            modal.style.display = 'flex'; // Показуємо вікно через 60 сек
        }
    }, 60000); // 60000 мс = 1 хвилина

    // Функція для закриття модалки (опціонально для зручності)
    window.closeModal = () => {
        modal.style.display = 'none';
    };

    // --- 4. ПЕРЕМИКАЧ ТЕМИ (Ніч/День) ---
    const themeBtn = document.getElementById('theme-toggle');
    
    function checkAutoTheme() {
        const hour = new Date().getHours();
        // Нічна тема з 21:00 до 07:00
        if (hour < 7 || hour >= 21) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }

    // Авто-перемикання при завантаженні
    checkAutoTheme();

    // Перемикання вручну кнопкою
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
        });
    }
});