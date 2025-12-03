const kromi = document.getElementById('kromi');
const message = document.getElementById('message');

// Kar taneleri
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.style.left = Math.random() * window.innerWidth + 'px';
    snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
    snowflake.style.animationDuration = Math.random() * 5 + 5 + 's';
    snowflake.innerText = '❄';
    document.body.appendChild(snowflake);

    setTimeout(() => { snowflake.remove(); }, 10000);
}
setInterval(createSnowflake, 200);

// Kırılma ve mesaj
kromi.addEventListener('click', () => {
    kromi.style.opacity = "0";
    kromi.style.transform = "scale(0)";

    // Parçaları oluştur
    for(let i=0; i<12; i++){
        const piece = document.createElement('div');
        piece.classList.add('piece');

        const rect = kromi.getBoundingClientRect();
        piece.style.left = rect.left + 50 + 'px';
        piece.style.top = rect.top + 50 + 'px';

        document.body.appendChild(piece);

        // Rastgele yön ve mesafe
        const x = (Math.random()-0.5)*200;
        const y = (Math.random()-0.5)*200;

        setTimeout(() => {
            piece.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random()*360}deg)`;
            piece.style.opacity = 0;
        }, 50);

        // 1 saniye sonra sil
        setTimeout(() => { piece.remove(); }, 1000);
    }

    setTimeout(() => { message.style.display = "block"; }, 500);
});
