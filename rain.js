// Falling digits behind the terminal, in whichever phosphor colour is on.
(function (root) {
  const SIZE = 18;
  const FRAME = 1000 / 20;

  class Rain {
    #canvas;
    #context;
    #drops = [];
    #last = 0;
    #frame = null;

    constructor(canvas) {
      this.#canvas = canvas;
      this.#context = canvas.getContext('2d');
      window.addEventListener('resize', () => this.#fit());
      document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()));
      this.#fit();
    }

    start() {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (this.#frame === null && !still) this.#frame = requestAnimationFrame((time) => this.#tick(time));
    }

    stop() {
      cancelAnimationFrame(this.#frame);
      this.#frame = null;
    }

    #fit() {
      const { clientWidth, clientHeight } = this.#canvas;
      this.#canvas.width = clientWidth;
      this.#canvas.height = clientHeight;
      const columns = Math.ceil(clientWidth / SIZE);
      const rows = clientHeight / SIZE;
      this.#drops = Array.from({ length: columns }, (_, i) => this.#drops[i] ?? Math.random() * -rows);
    }

    #tick(time) {
      this.#frame = requestAnimationFrame((next) => this.#tick(next));
      if (time - this.#last < FRAME) return;
      this.#last = time;
      const { width, height } = this.#canvas;
      const context = this.#context;
      // Fades what is there towards transparent, which leaves the tails
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = 'rgba(0, 0, 0, 0.09)';
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'source-over';
      context.fillStyle = getComputedStyle(this.#canvas).color;
      context.font = `${SIZE}px "Sometype Mono", monospace`;
      this.#drops = this.#drops.map((row, column) => {
        context.fillText(Math.random() < 0.5 ? '0' : '1', column * SIZE, row * SIZE);
        return row * SIZE > height && Math.random() > 0.97 ? 0 : row + 1;
      });
    }
  }

  root.Rain = Rain;
})(this);
