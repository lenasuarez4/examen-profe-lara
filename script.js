// =============================
// FORMULA: DERIVADA MATERIAL
// a = dv/dt + (v · ∇) v
// Campo demostrativo
// =============================

function dibujar() {
    const canvas = document.getElementById("lienzo");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const A = parseFloat(document.getElementById("A").value);
    const B = parseFloat(document.getElementById("B").value);
    const C = parseFloat(document.getElementById("C").value);
    const t = parseFloat(document.getElementById("tiempo").value);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const step = 50;

    for (let x = -200; x <= 200; x += step) {
        for (let y = -200; y <= 200; y += step) {

            // ===== CAMPO DE VELOCIDAD =====
            const vx = -A * y;
            const vy =  A * x;
            const vz =  C * Math.sin(t * B);

            // ===== DERIVADA MATERIAL =====
            const dvx_dt = 0;
            const dvy_dt = 0;
            const dvz_dt = C * B * Math.cos(t * B);

            // (v · ∇)v simplificado
            const ax = -A * A * x;
            const ay = -A * A * y;
            const az = dvz_dt;

            const scale = 0.05;

            const x0 = cx + x;
            const y0 = cy + y;

            const x1 = x0 + ax * scale;
            const y1 = cy + y + ay * scale;

            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.strokeStyle = "#0a84b5";
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(x1, y1, 3, 0, Math.PI * 2);
            ctx.fillStyle = "#0a84b5";
            ctx.fill();
        }
    }
}

function actualizar() {
    document.getElementById("valA").textContent = document.getElementById("A").value;
    document.getElementById("valB").textContent = document.getElementById("B").value;
    document.getElementById("valC").textContent = document.getElementById("C").value;
    dibujar();
}

function descargar() {
    const nombre = prompt("¿Cuál es tu nombre para guardar la imagen?");

    if (!nombre) {
        alert("Debes escribir un nombre.");
        return;
    }

    const canvas = document.getElementById("lienzo");
    const link = document.createElement("a");

    link.download = `campo_aceleracion_${nombre}.png`;
    link.href = canvas.toDataURL();
    link.click();
}

dibujar();
