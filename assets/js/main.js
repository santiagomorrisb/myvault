document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MENÚ MÓVIL REACTIVO ---
    const btnMobile = document.getElementById('mobile-menu-btn');
    const menuMobile = document.getElementById('mobile-menu');

    if (btnMobile && menuMobile) {
        btnMobile.addEventListener('click', () => {
            menuMobile.classList.toggle('hidden');
            // Cambiar icono
            const icon = btnMobile.querySelector('i');
            if (menuMobile.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        });
    }

    // --- 2. HEADER SHADOW ON SCROLL ---
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }
    });

    // --- 3. LÓGICA RGPD (Cookies & Modal) ---
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');
    const rejectBtn = document.getElementById('reject-cookies');

    // Modal Elements
    const privacyModal = document.getElementById('privacy-modal');
    const openBtns = [document.getElementById('open-privacy-footer'), document.getElementById('open-privacy-banner')];
    const closeBtns = [document.getElementById('close-modal'), document.getElementById('close-modal-btn')];

    // Verificar estado inicial
    if (!localStorage.getItem('myvault_consent')) {
        // Mostrar banner con un pequeño delay elegante
        setTimeout(() => {
            cookieBanner.classList.remove('hidden');
            cookieBanner.classList.add('flex', 'fade-in-up'); // Añadir animación
        }, 1500);
    }

    // Aceptar
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('myvault_consent', 'accepted');
            cookieBanner.classList.add('hidden');
            // Aquí activarías Google Analytics si lo tuvieras
            console.log('Cookies Aceptadas: Analytics ON');
        });
    }

    // Rechazar
    if (rejectBtn) {
        rejectBtn.addEventListener('click', () => {
            localStorage.setItem('myvault_consent', 'rejected');
            cookieBanner.classList.add('hidden');
            console.log('Cookies Rechazadas: Analytics OFF');
        });
    }

    // Modal Logic (Abrir/Cerrar)
    openBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                privacyModal.classList.remove('hidden');
            });
        }
    });

    closeBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                privacyModal.classList.add('hidden');
            });
        }
    });

    // Cerrar click fuera
    if (privacyModal) {
        privacyModal.addEventListener('click', (e) => {
            if (e.target.classList.contains('bg-slate-900/80')) { // Click en el overlay
                privacyModal.classList.add('hidden');
            }
        });
    }

    // --- LÓGICA MODAL TÉRMINOS (Añadir al main.js existente) ---
    const termsModal = document.getElementById('terms-modal');
    const openTermsBtn = document.getElementById('open-terms-footer');
    const closeTermsBtns = [document.getElementById('close-terms'), document.getElementById('close-terms-btn')];

    if (openTermsBtn && termsModal) {
        openTermsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            termsModal.classList.remove('hidden');
        });

        closeTermsBtns.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => {
                    termsModal.classList.add('hidden');
                });
            }
        });

        // Cerrar al hacer click fuera
        termsModal.addEventListener('click', (e) => {
            if (e.target.classList.contains('bg-slate-900/80')) {
                termsModal.classList.add('hidden');
            }
        });
    }

    // --- 4. FORMULARIO DE CONTACTO (EmailJS) ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        // Enlazar el botón de privacidad del formulario al modal existente
        const formPrivacyLink = document.getElementById('link-privacy-form');
        const privacyModal = document.getElementById('privacy-modal'); // Asegúrate de que el ID coincida con tu modal

        if (formPrivacyLink && privacyModal) {
            formPrivacyLink.addEventListener('click', (e) => {
                e.preventDefault();
                privacyModal.classList.remove('hidden');
            });
        }

        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Elementos UI
            const btn = document.getElementById('btn-enviar');
            const btnText = document.getElementById('btn-text');
            const btnIcon = document.getElementById('btn-icon');
            const spinner = document.getElementById('btn-spinner');
            const alertBox = document.getElementById('form-alert');

            // Estado: CARGANDO
            btn.disabled = true;
            btnText.innerText = 'Enviando...';
            btnIcon.classList.add('hidden');
            spinner.classList.remove('hidden');

            // Ocultar alerta previa
            alertBox.classList.add('hidden');
            alertBox.className = "hidden p-4 rounded-lg text-sm text-center";

            // Datos de EmailJS (Tus IDs)
            const serviceID = "service_4z2hvs2";
            const templateID = "template_6khiw1n";

            // Crear un input oculto dinámicamente para la hora si no existe
            let timeInput = this.querySelector('input[name="time"]');
            if (!timeInput) {
                timeInput = document.createElement('input');
                timeInput.type = 'hidden';
                timeInput.name = 'time';
                this.appendChild(timeInput);
            }
            // Poner la hora actual formateada
            timeInput.value = new Date().toLocaleString('es-ES', {
                dateStyle: 'medium',
                timeStyle: 'short'
            });

            emailjs.sendForm(serviceID, templateID, this)
                .then(() => {
                    // --- ÉXITO ---
                    btn.disabled = false;
                    spinner.classList.add('hidden');
                    btnIcon.classList.remove('hidden');
                    btnText.innerText = '¡Mensaje Enviado!';

                    // Alerta Verde (Tailwind)
                    alertBox.classList.remove('hidden');
                    alertBox.classList.add('bg-green-100', 'text-green-700', 'border', 'border-green-200');
                    alertBox.innerHTML = '<i class="fas fa-check-circle mr-2"></i> Recibido. Te contactaremos pronto.';

                    contactForm.reset();

                    setTimeout(() => {
                        btnText.innerText = 'Enviar Mensaje';
                        alertBox.classList.add('hidden');
                    }, 5000);

                }, (err) => {
                    // --- ERROR ---
                    btn.disabled = false;
                    spinner.classList.add('hidden');
                    btnIcon.classList.remove('hidden');
                    btnText.innerText = 'Reintentar';

                    // Alerta Roja (Tailwind)
                    alertBox.classList.remove('hidden');
                    alertBox.classList.add('bg-red-100', 'text-red-700', 'border', 'border-red-200');
                    alertBox.innerHTML = 'Error de conexión. Por favor inténtalo de nuevo.';
                    console.log('FAILED...', err);
                });
        });
    }
});