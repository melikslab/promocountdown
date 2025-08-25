/**
* 2007-2025 PrestaShop
*
* NOTICE OF LICENSE
*
* This source file is subject to the Academic Free License (AFL 3.0)
* that is bundled with this package in the file LICENSE.txt.
* It is also available through the world-wide-web at this URL:
* http://opensource.org/licenses/afl-3.0.php
* If you did not receive a copy of the license and are unable to
* obtain it through the world-wide-web, please send an email
* to license@prestashop.com so we can send you a copy immediately.
*
* DISCLAIMER
*
* Do not edit or add to this file if you wish to upgrade PrestaShop to newer
* versions in the future. If you wish to customize PrestaShop for your
* needs please refer to http://www.prestashop.com for more information.
*
*  @author    Meliks Lab <contact@prestashop.com>
*  @copyright 2007-2025 Meliks Lab
*  @license   http://opensource.org/licenses/afl-3.0.php  Academic Free License (AFL 3.0)
*  International Registered Trademark & Property of Meliks Lab
*
* Don't forget to prefix your containers with your own identifier
* to avoid any conflicts with others containers.
*/

function initPromoCountdown() {
    const countdownElement = document.getElementById('promo-countdown');
    const expiredElement = document.getElementById('countdown-expired');
    
    if (!countdownElement) {
        return;
    }
    
    const endTime = parseInt(countdownElement.getAttribute('data-end-time'));
    
    if (!endTime) {
        return;
    }
    
    // Elementos del DOM
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        if (distance < 0) {
            // La promoción ha terminado
            countdownElement.style.display = 'none';
            if (expiredElement) {
                expiredElement.style.display = 'block';
            }
            return;
        }
        
        // Calcular tiempo restante
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Actualizar el DOM con animación
        updateWithAnimation(daysElement, formatTime(days));
        updateWithAnimation(hoursElement, formatTime(hours));
        updateWithAnimation(minutesElement, formatTime(minutes));
        updateWithAnimation(secondsElement, formatTime(seconds));
        
        // Añadir efectos visuales cuando queda poco tiempo
        if (distance < 300000) { // Menos de 5 minutos
            countdownElement.classList.add('urgent');
            addUrgentStyles();
        } else if (distance < 3600000) { // Menos de 1 hora
            countdownElement.classList.add('warning');
            addWarningStyles();
        }
    }
    
    function updateWithAnimation(element, newValue) {
        if (!element) return;
        
        const currentValue = element.textContent;
        if (currentValue !== newValue) {
            element.style.transform = 'scale(1.1)';
            element.textContent = newValue;
            
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    function formatTime(time) {
        return time < 10 ? '0' + time : time.toString();
    }
    
    function addUrgentStyles() {
        const wrapper = document.querySelector('.promo-countdown-wrapper');
        if (wrapper) {
            wrapper.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            wrapper.style.animation = 'pulse 1s ease-in-out infinite';
        }
    }
    
    function addWarningStyles() {
        const wrapper = document.querySelector('.promo-countdown-wrapper');
        if (wrapper) {
            wrapper.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
        }
    }
    
    // Inicializar el contador
    updateCountdown();
    
    // Actualizar cada segundo
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // Limpiar el intervalo cuando la página se va a descargar
    window.addEventListener('beforeunload', function() {
        clearInterval(countdownInterval);
    });
    
    // Manejar visibilidad de la página (pausar cuando no está visible)
    let isVisible = true;
    
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            isVisible = false;
            clearInterval(countdownInterval);
        } else {
            isVisible = true;
            updateCountdown(); // Actualizar inmediatamente al volver
            setInterval(updateCountdown, 1000); // Reiniciar el intervalo
        }
    });
}

// Función para mostrar notificaciones cuando la promoción está por terminar
function showUrgentNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('¡Promoción por terminar!', {
            body: 'Quedan menos de 5 minutos para que termine la oferta.',
            icon: '/img/logo.jpg' // Ajusta la ruta según tu tema
        });
    }
}

// Solicitar permisos de notificación (opcional)
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// Auto-inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    initPromoCountdown();
    requestNotificationPermission();
});

// Compatibilidad con AJAX y páginas dinámicas
if (typeof prestashop !== 'undefined') {
    prestashop.on('updatedProduct', function() {
        setTimeout(initPromoCountdown, 100);
    });
}