import { Fireworks } from 'fireworks-js';
import type { FireworksOptions } from 'fireworks-js';

let options: FireworksOptions = {
    autoresize: true,
    opacity: 0.5
};

let fwInstance: Fireworks;

export function fireworksAction(node: HTMLElement) {
    fwInstance = new Fireworks(node, options);

    return {
        destroy() {
            fwInstance.stop();
        }
    };
}

export function triggerFireworksBurst(amount: number = 3) {
    if (!fwInstance) return;

    let count = 0;

    const i = setInterval(() => {
        count++;
        if (count >= amount) clearInterval(i);
        if (fwInstance) fwInstance.launch();
    }, 200);
}
