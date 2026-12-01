// Démo interactive : traitements d'image classiques en JavaScript pur (Canvas API).

const fileInput = document.getElementById('demo-file');
const filterSelect = document.getElementById('demo-filter');
const thresholdInput = document.getElementById('demo-threshold');
const thresholdValue = document.getElementById('threshold-value');
const thresholdWrap = document.getElementById('threshold-wrap');
const canvas = document.getElementById('demo-canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

let original = null; // ImageData de l'image source

function drawPlaceholder() {
    if (original) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#888';
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    const fr = document.documentElement.lang === 'fr';
    ctx.fillText(fr ? 'Choisissez une image pour commencer' : 'Choose an image to start', canvas.width / 2, canvas.height / 2);
}

function toGray(data) {
    const gray = new Float32Array(data.length / 4);
    for (let i = 0; i < gray.length; i++) {
        const p = i * 4;
        gray[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    }
    return gray;
}

function grayToImageData(gray, w, h) {
    const out = new ImageData(w, h);
    for (let i = 0; i < gray.length; i++) {
        const v = Math.max(0, Math.min(255, gray[i]));
        const p = i * 4;
        out.data[p] = out.data[p + 1] = out.data[p + 2] = v;
        out.data[p + 3] = 255;
    }
    return out;
}

// Convolution 3x3 sur une image en niveaux de gris (bords répliqués).
function convolve(gray, w, h, kernel) {
    const out = new Float32Array(gray.length);
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
                const yy = Math.min(h - 1, Math.max(0, y + ky));
                for (let kx = -1; kx <= 1; kx++) {
                    const xx = Math.min(w - 1, Math.max(0, x + kx));
                    sum += gray[yy * w + xx] * kernel[(ky + 1) * 3 + (kx + 1)];
                }
            }
            out[y * w + x] = sum;
        }
    }
    return out;
}

const GAUSS = [1, 2, 1, 2, 4, 2, 1, 2, 1].map(v => v / 16);
const SOBEL_X = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
const SOBEL_Y = [-1, -2, -1, 0, 0, 0, 1, 2, 1];

function applyFilter() {
    thresholdWrap.hidden = filterSelect.value !== 'threshold';
    if (!original) return;

    const { width: w, height: h, data } = original;
    let result;

    switch (filterSelect.value) {
        case 'grayscale':
            result = grayToImageData(toGray(data), w, h);
            break;
        case 'threshold': {
            const t = Number(thresholdInput.value);
            const g = toGray(data).map(v => (v >= t ? 255 : 0));
            result = grayToImageData(g, w, h);
            break;
        }
        case 'blur': {
            let g = toGray(data);
            for (let i = 0; i < 3; i++) g = convolve(g, w, h, GAUSS);
            result = grayToImageData(g, w, h);
            break;
        }
        case 'sobel': {
            const g = convolve(toGray(data), w, h, GAUSS);
            const gx = convolve(g, w, h, SOBEL_X);
            const gy = convolve(g, w, h, SOBEL_Y);
            const mag = gx.map((v, i) => Math.hypot(v, gy[i]));
            result = grayToImageData(mag, w, h);
            break;
        }
        default:
            result = original;
    }
    ctx.putImageData(result, 0, 0);
}

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
        // Redimensionne pour garder la démo fluide.
        const scale = Math.min(1, 640 / img.width, 480 / img.height);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        original = ctx.getImageData(0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(img.src);
        applyFilter();
    };
    img.src = URL.createObjectURL(file);
});

filterSelect.addEventListener('change', applyFilter);
thresholdInput.addEventListener('input', () => {
    thresholdValue.textContent = thresholdInput.value;
    applyFilter();
});

document.addEventListener('langchange', drawPlaceholder);
drawPlaceholder();
applyFilter();
