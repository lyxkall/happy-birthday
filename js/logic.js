let animationPaused = true;

    function checkOrientation() {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      const isPortrait = window.innerHeight > window.innerWidth;

      if (isMobile && isPortrait) {
        document.getElementById('rotateWarning').style.display = 'flex';
        pauseAllAnimations();
        document.body.style.overflow = 'hidden';
        return false;
      } else {
        document.getElementById('rotateWarning').style.display = 'none';
        if (animationPaused) resumeAllAnimations();
        document.body.style.overflow = '';
        return true;
      }
    }

    function pauseAllAnimations() {
      animationPaused = true;
      if (typeof stopMatrixAnimation === 'function') stopMatrixAnimation();
      if (typeof stopHeartAnimation === 'function') stopHeartAnimation();
    }

    function resumeAllAnimations() {
      animationPaused = false;
      if (typeof startMatrixAnimation === 'function') startMatrixAnimation();
      if (typeof startHeartAnimation === 'function') startHeartAnimation();
    }

    let isOrientationCorrect = checkOrientation();

    // Cek ulang kalau resize/rotate
    window.addEventListener('resize', () => {
      isOrientationCorrect = checkOrientation();
      if (isOrientationCorrect) {
        setTimeout(() => {
          document.getElementById("bukuOverlay").classList.add("show");
        }, 20000);
      }
    });

    // Tampilkan buku 20 detik setelah load jika landscape
    if (isOrientationCorrect) {
      setTimeout(() => {
        document.getElementById("bukuOverlay").classList.add("show");
      }, 20000);
    }