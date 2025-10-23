class Progress {
    constructor(container, opts = {}) {
        this.container = container;
        this.state = { value: 60, animated: false, hidden: false, ...opts };
        this._init();
        this.update(this.state.value);
    }

    _init() {
        const ns = 'http://www.w3.org/2000/svg'
        this.wrapper = document.createElement('div')
        this.wrapper.className = 'progress-canvas'

        this.svg = document.createElementNS(ns, 'svg');
        this.svg.setAttribute('viewBox', '0 0 100 100')
        this.svg.style.transform = 'rotate(-90deg)'

        this.label = document.createElement('div')
        this.label.className = 'progress-label'

        this.wrapper.append(this.svg, this.label)
        this.container.appendChild(this.wrapper)

        const radius = 40
        const circumference = 2 * Math.PI * radius

        this.bg = document.createElementNS(ns, 'circle')
        this.bg.setAttribute('cx', 50)
        this.bg.setAttribute('cy', 50)
        this.bg.setAttribute('r', radius)
        this.bg.setAttribute('class', 'progress-ring-bg')

        this.fill = document.createElementNS(ns, 'circle')
        this.fill.setAttribute('cx', 50)
        this.fill.setAttribute('cy', 50)
        this.fill.setAttribute('r', radius)
        this.fill.setAttribute('class', 'progress-ring-fill')
        this.fill.setAttribute('stroke-dasharray', String(circumference))
        this.fill.setAttribute('stroke-dashoffset', String(circumference))

        this.svg.append(this.bg, this.fill)
        this.circumference = circumference

    }

    clamp(v) {
        return Math.max(0, Math.min(100, v))
    }


    update() {
        const v = this.clamp(this.state.value)
        this.label.textContent = v + '%'
        this.fill.setAttribute('stroke-dashoffset', this.circumference * (1 - v / 100))

        this.svg.classList.toggle('is-animated', this.state.animated)
        this.wrapper.classList.toggle('is-hidden', this.state.hidden)

        this.svg.setAttribute('aria-valuenow', v)
        this.svg.setAttribute('aria-valuemin', '0')
        this.svg.setAttribute('aria-valuenow', '100')

    }

    setValue(v) {
        this.state.value = this.clamp(v)
        this.update()
        return this
    }

    setAnimated(flag) {
        this.state.animated = !!flag
        this.update()
        return this
    }

    setHidden(flag) {
        this.state.hidden = !!flag
        this.update()
        return this
    }

}

window.Progress = Progress;

const root = document.getElementById('progress-root')
const progress = new Progress(root, { value: 10 })


