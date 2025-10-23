class Progress {
    constructor(container, opts = {}) {
        this.container = container;
        this.state = { value: 60, animated: false, hidden: false, ...opts };
        this._init();
    }

}

window.Progress = Progress;

