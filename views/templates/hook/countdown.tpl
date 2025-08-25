<div id="promo-countdown-container" class="promo-countdown-wrapper">
    <div class="promo-countdown-message">
        <i class="icon-clock"></i>
        <span>{l s='¡Oferta limitada!' mod='promocountdown'}</span>
    </div>
    
    <div id="promo-countdown" class="countdown-timer" data-end-time="{$promo_end_timestamp}">
        <div class="countdown-item">
            <span class="countdown-number" id="days">00</span>
            <span class="countdown-label">{l s='Días' mod='promocountdown'}</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="hours">00</span>
            <span class="countdown-label">{l s='Horas' mod='promocountdown'}</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="minutes">00</span>
            <span class="countdown-label">{l s='Min' mod='promocountdown'}</span>
        </div>
        <div class="countdown-separator">:</div>
        <div class="countdown-item">
            <span class="countdown-number" id="seconds">00</span>
            <span class="countdown-label">{l s='Seg' mod='promocountdown'}</span>
        </div>
    </div>
    
    <div class="countdown-expired" id="countdown-expired" style="display: none;">
        <span class="expired-message">{l s='¡Promoción finalizada!' mod='promocountdown'}</span>
    </div>
</div>

<script type="text/javascript">
    document.addEventListener('DOMContentLoaded', function() {
        if (typeof initPromoCountdown === 'function') {
            initPromoCountdown();
        }
    });
</script>