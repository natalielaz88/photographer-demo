// Появление кнопки при прокрутке
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');

    document.querySelectorAll('.gallery img').forEach(el => {
        el.style.cursor = 'zoom-in';
        el.addEventListener('click', () => {
            img.src = el.src;
            img.alt = el.alt || '';
            box.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    function closeBox() {
        box.style.display = 'none';
        document.body.style.overflow = '';
        img.src = '';
    }
    closeBtn.addEventListener('click', closeBox);
    box.addEventListener('click', (e) => { if (e.target === box) closeBox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBox(); });
});

const serviceItems = document.querySelectorAll('.service-item');
const serviceImg = document.getElementById('service-img');

serviceItems.forEach(item => {
    item.addEventListener('click', () => {
        // убрать активный класс у всех
        serviceItems.forEach(i => i.classList.remove('active'));
        // добавить активный выбранному
        item.classList.add('active');
        // сменить картинку
        serviceImg.src = item.dataset.image;
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const burger = document.getElementById('hamburger');
    const menu = document.getElementById('navMenu');
    if (burger && menu) {
        burger.addEventListener('click', () => menu.classList.toggle('show'));
    }
});

const mq = window.matchMedia('(max-width: 768px)');
function scrollImgIfMobile() {
    if (mq.matches) {
        document.getElementById('service-img')?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

const serviceItems1 = document.querySelectorAll('.service-item');
const serviceImg1 = document.getElementById('service-img');

serviceItems1.forEach(item => {
    item.addEventListener('click', () => {
        serviceItems1.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        serviceImg1.src = item.dataset.image;
        scrollImgIfMobile();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    const sendBtn = document.getElementById('sendBtn');

    function setStatus(text, type = '') {
        statusEl.className = 'form-status ' + type;
        statusEl.textContent = text || '';
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatus('');

        const name = form.name.value.trim();
        const phone = form.phone.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        // Валидация
        if (!name) {
            setStatus('Укажите имя.', 'error');
            return;
        }
        if (!phone && !email) {
            setStatus('Укажите телефон или e-mail.', 'error');
            return;
        }

        // Блокируем кнопку
        sendBtn.disabled = true;
        setStatus('Отправляем...', '');

        try {
            const resp = await fetch(form.action, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(form)
            });

            if (resp.ok) {
                form.reset();
                setStatus('Спасибо! Заявка отправлена.', 'success');
            } else {
                // Formspree присылает JSON с ошибкой
                const data = await resp.json().catch(() => ({}));
                setStatus(data?.error || 'Ошибка отправки. Попробуйте позже.', 'error');
            }
        } catch (err) {
            setStatus('Сеть недоступна. Проверьте интернет и попробуйте снова.', 'error');
        } finally {
            sendBtn.disabled = false;
        }
    });
});

