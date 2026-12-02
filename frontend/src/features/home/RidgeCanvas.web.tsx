import { useEffect, useRef } from 'react';

// Cordillera de los Andes dibujada como líneas de datos que ondulan
// y se levantan al pasar el cursor. Se pausa fuera de pantalla y
// respeta la preferencia de reducir movimiento.
const STOPS: [number, string][] = [
    [0, '#ff7a45'],
    [0.45, '#ff3d7f'],
    [0.75, '#7b6cff'],
    [1, '#3d5afe'],
];

function peak(x: number) {
    return (
        0.55 * Math.exp(-((x - 0.68) ** 2) / 0.012) +
        0.38 * Math.exp(-((x - 0.82) ** 2) / 0.006) +
        0.3 * Math.exp(-((x - 0.45) ** 2) / 0.02) +
        0.22 * Math.exp(-((x - 0.2) ** 2) / 0.03) +
        0.036 * Math.sin(x * 23)
    );
}

export function RidgeCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');

        if (!canvas || !context) {
            return;
        }

        const host = canvas.parentElement ?? canvas;
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        let width = 0;
        let height = 0;
        let pointerX = -1e4;
        let pointerY = -1e4;
        let frame = 0;
        let visible = true;

        const resize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const draw = (time: number) => {
            context.clearRect(0, 0, width, height);

            const rows = width < 640 ? 22 : 34;
            const base = height * 0.5;
            const gap = (height * 0.5) / rows;
            const step = width < 640 ? 6 : 5;
            const gradient = context.createLinearGradient(0, 0, width, 0);
            STOPS.forEach(([offset, color]) => gradient.addColorStop(offset, color));

            for (let row = 0; row < rows; row += 1) {
                const y0 = base + row * gap;
                const depth = row / rows;
                const amplitude = height * (0.42 - depth * 0.28);

                context.beginPath();

                for (let x = 0; x <= width + step; x += step) {
                    const nx = x / width;
                    let h = peak(nx + depth * 0.08) * amplitude * (1 - depth * 0.4);
                    h += Math.sin(nx * 14 + row * 0.7 + time * 0.0006) * 6 * (1 - depth);
                    h += Math.sin(nx * 41 + row * 1.3) * 3;

                    const distance = Math.hypot(x - pointerX, y0 - h - pointerY);
                    if (distance < 160) {
                        h += (160 - distance) * 0.35 * (1 - depth * 0.5);
                    }

                    if (x === 0) {
                        context.moveTo(x, y0 - h);
                    } else {
                        context.lineTo(x, y0 - h);
                    }
                }

                context.lineTo(width, height);
                context.lineTo(0, height);
                context.closePath();
                context.globalAlpha = 0.92;
                context.fillStyle = '#08091a';
                context.fill();
                context.globalAlpha = 0.25 + 0.68 * (1 - depth);
                context.strokeStyle = gradient;
                context.lineWidth = row === 0 ? 2 : 1.2;
                context.stroke();
            }

            context.globalAlpha = 1;
        };

        const loop = (time: number) => {
            draw(time);
            frame = visible ? requestAnimationFrame(loop) : 0;
        };

        const onPointerMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointerX = event.clientX - rect.left;
            pointerY = event.clientY - rect.top;
        };

        const onPointerLeave = () => {
            pointerX = -1e4;
            pointerY = -1e4;
        };

        const resizeObserver = new ResizeObserver(() => {
            resize();
            if (reduceMotion) {
                draw(0);
            }
        });
        resizeObserver.observe(canvas);
        resize();

        let intersectionObserver: IntersectionObserver | undefined;

        if (reduceMotion) {
            draw(0);
        } else {
            host.addEventListener('pointermove', onPointerMove);
            host.addEventListener('pointerleave', onPointerLeave);
            intersectionObserver = new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting;
                if (visible && !frame) {
                    frame = requestAnimationFrame(loop);
                }
            });
            intersectionObserver.observe(canvas);
            frame = requestAnimationFrame(loop);
        }

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            intersectionObserver?.disconnect();
            host.removeEventListener('pointermove', onPointerMove);
            host.removeEventListener('pointerleave', onPointerLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                display: 'block',
            }}
        />
    );
}
