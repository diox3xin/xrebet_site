(() => {
  const illustration = new URL('assets/spine-overlay.png', document.currentScript.src);

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="spine-background" aria-hidden="true">
      <svg width="480" height="100%" focusable="false">
        <defs>
          <image id="spine-illustration" href="${illustration.href}" width="480" height="640" />
          <pattern id="spine-seamless" width="480" height="1280" patternUnits="userSpaceOnUse">
            <use href="#spine-illustration" />
            <use href="#spine-illustration" transform="translate(0 1280) scale(1 -1)" />
          </pattern>
        </defs>
        <rect width="480" height="100%" fill="url(#spine-seamless)" />
      </svg>
    </div>
  `);
})();
