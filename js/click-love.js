/* ========== 鼠标点击爱心 / 文字特效 ========== */
(function () {
  'use strict';

  // 爱心数组（emoji 形式，渲染兼容性好）
  var hearts = ['💖', '💕', '💗', '💓', '💞', '🌸', '✨'];

  document.addEventListener('click', function (e) {
    var heart = document.createElement('span');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.position = 'fixed';
    heart.style.left = (e.clientX - 12) + 'px';
    heart.style.top = (e.clientY - 12) + 'px';
    heart.style.fontSize = (16 + Math.random() * 12) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.userSelect = 'none';
    heart.style.zIndex = '99999';
    heart.style.transition = 'all 1.2s cubic-bezier(0.25, 0.8, 0.25, 1)';
    heart.style.opacity = '1';
    document.body.appendChild(heart);

    // 触发动画
    requestAnimationFrame(function () {
      heart.style.transform = 'translate(' + (Math.random() * 80 - 40) + 'px, -120px) rotate(' + (Math.random() * 60 - 30) + 'deg)';
      heart.style.opacity = '0';
    });

    setTimeout(function () {
      heart.remove();
    }, 1300);
  });
})();
