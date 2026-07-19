// Configuración del catálogo
const productos = [
    { id: 1, nombre: "Franela Oversize Premium", categoria: "Hombre", tipo: "Franela", precio: 15.00, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
    { id: 2, nombre: "Camisa Lino Casual", categoria: "Hombre", tipo: "Camisa", precio: 22.50, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600" },
    { id: 3, nombre: "Pantalón Denim Slim Fit", categoria: "Hombre", tipo: "Pantalón", precio: 32.00, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600" },
    { id: 4, nombre: "Hoodie Algodón Esencial", categoria: "Hombre", tipo: "Suéter", precio: 28.00, img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600" },
    { id: 5, nombre: "Bermuda Casual Confort", categoria: "Hombre", tipo: "Short", precio: 16.50, img: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600" },
    { id: 6, nombre: "Chaqueta Denim Clásica", categoria: "Hombre", tipo: "Chaqueta", precio: 40.00, img: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=600" },
    { id: 7, nombre: "Vestido Midi Ajustado", categoria: "Mujer", tipo: "Vestido", precio: 27.00, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600" },
    { id: 8, nombre: "Falda Plisada Minimalista", categoria: "Mujer", tipo: "Falda", precio: 19.50, img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600" },
    { id: 9, nombre: "Top Ribbed Básico", categoria: "Mujer", tipo: "Top", precio: 9.99, img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600" },
    { id: 10, nombre: "Blusa Cuello V Satinada", categoria: "Mujer", tipo: "Blusa", precio: 21.00, img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600" },
    { id: 11, nombre: "Pantalón Wide Leg Confort", categoria: "Mujer", tipo: "Pantalón", precio: 35.00, img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600" },
    { id: 12, nombre: "Suéter Knit Oversize", categoria: "Mujer", tipo: "Suéter", precio: 29.99, img: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600" }
];

let carrito = [];
let filtroActual = 'Todos';

// Reemplaza esto con tu número de WhatsApp real (Código de país + número, sin espacios ni símbolos)
const TELEFONO_TIENDA = "584125493344"; 

let datosCliente = { nombre: '', cedula: '', telefono: '', direccion: '', metodoPago: '' };

// Al cargar el documento, mostramos los productos de una vez
window.onload = function() {
    renderizarCatalogo();
};

function renderizarCatalogo() {
    const contenedor = document.getElementById('catalogo');
    if (!contenedor) return; 
    const tasa = parseFloat(document.getElementById('tasaCambio').value) || 1;
    contenedor.innerHTML = '';

    const productosFiltrados = filtroActual === 'Todos' 
        ? productos 
        : productos.filter(p => p.categoria.toLowerCase() === filtroActual.toLowerCase());

    productosFiltrados.forEach(p => {
        const precioVES = (p.precio * tasa).toFixed(2);
        contenedor.innerHTML += `
            <div class="product-card" onclick="abrirModal(${p.id})">
                <div class="product-image-wrapper">
                    <span class="gender-badge">${p.categoria}</span>
                    <img src="${p.img}" alt="${p.nombre}">
                </div>
                <div class="product-info">
                    <div class="product-tag">${p.tipo}</div>
                    <div class="product-title">${p.nombre}</div>
                    <div class="product-prices">
                        <span class="price-usd">$${p.precio.toFixed(2)}</span>
                        <span class="price-ves">Bs. ${precioVES}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function actualizarPreciosPorTasa() {
    renderizarCatalogo();
    actualizarTotalesCarrito();
}

function filtrarCategoria(categoria, boton) {
    filtroActual = categoria;
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    boton.classList.add('active');
    renderizarCatalogo();
}

function abrirModal(id) {
    const p = productos.find(prod => prod.id === id);
    const tasa = parseFloat(document.getElementById('tasaCambio').value) || 1;
    const modal = document.getElementById('modalProducto');
    const contenido = document.getElementById('modalContenido');

    contenido.innerHTML = `
        <div class="modal-left">
            <img src="${p.img}" alt="${p.nombre}">
        </div>
        <div class="modal-right">
            <h2>${p.nombre}</h2>
            <div class="modal-price">$${p.precio.toFixed(2)} / Bs. ${(p.precio * tasa).toFixed(2)}</div>
            <div class="selector-group">
                <label for="modalTalla">Elige tu Talla</label>
                <select id="modalTalla">
                    <option value="S">S (Small)</option>
                    <option value="M" selected>M (Medium)</option>
                    <option value="L">L (Large)</option>
                    <option value="XL">XL (X-Large)</option>
                </select>
            </div>
            <div class="selector-group">
                <label for="modalCantidad">Cantidad</label>
                <input type="number" id="modalCantidad" value="1" min="1" max="10">
            </div>
            <button class="btn-add-cart" onclick="agregarAlCarrito(${p.id})">Añadir a la bolsa</button>
        </div>
    `;
    modal.style.display = 'flex';
}

function cerrarModal() {
    document.getElementById('modalProducto').style.display = 'none';
}

function agregarAlCarrito(id) {
    const p = productos.find(prod => prod.id === id);
    const talla = document.getElementById('modalTalla').value;
    const cantidad = parseInt(document.getElementById('modalCantidad').value) || 1;

    const indexExistente = carrito.findIndex(item => item.id === id && item.talla === talla);

    if (indexExistente > -1) {
        carrito[indexExistente].cantidad += cantidad;
    } else {
        carrito.push({ ...p, talla, cantidad });
    }

    cerrarModal();
    actualizarItemsCarritoUI();
}

function actualizarItemsCarritoUI() {
    const contenedor = document.getElementById('itemsCarrito');
    
    if (carrito.length === 0) {
        contenedor.innerHTML = '<p class="empty-cart-msg">Tu bolsa está vacía.</p>';
        actualizarTotalesCarrito();
        return;
    }

    contenedor.innerHTML = carrito.map((item, index) => `
        <div class="cart-item">
            <div>
                <strong>${item.nombre}</strong> <span style="color:#64748b;">(${item.talla})</span><br>
                <span>${item.cantidad}x × $${item.precio.toFixed(2)}</span>
            </div>
            <div style="text-align: right;">
                <strong>$${(item.precio * item.cantidad).toFixed(2)}</strong><br>
                <span style="color:#ef4444; cursor:pointer; font-size:11px;" onclick="eliminarDelCarrito(${index})">Eliminar</span>
            </div>
        </div>
    `).join('');

    actualizarTotalesCarrito();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarItemsCarritoUI();
}

function actualizarTotalesCarrito() {
    const tasa = parseFloat(document.getElementById('tasaCambio').value) || 1;
    const totalUSD = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const totalVES = totalUSD * tasa;

    document.getElementById('totalUSD').innerText = `$${totalUSD.toFixed(2)}`;
    document.getElementById('totalVES').innerText = `Bs. ${totalVES.toFixed(2)}`;
}

// ABRE EL PROCESO DE PAGO Y AUTOCOMPLETA CON LOCALSTORAGE
function abrirCheckout() {
    if (carrito.length === 0) {
        alert("Tu bolsa está vacía. Agrega prendas para continuar.");
        return;
    }
    
    document.getElementById('modalCheckout').style.display = 'flex';

    // Aquí actúa la memoria (LocalStorage): si el cliente ya compró antes, rellena los campos automáticamente
    const datosGuardados = localStorage.getItem('seeda_cliente');
    if (datosGuardados) {
        const datos = JSON.parse(datosGuardados);
        document.getElementById('billNombre').value = datos.nombre || '';
        document.getElementById('billCedula').value = datos.cedula || '';
        document.getElementById('billTelefono').value = datos.telefono || '';
        document.getElementById('billDireccion').value = datos.direccion || '';
        document.getElementById('billPago').value = datos.metodoPago || 'Pago Móvil';
    }
}

function cerrarCheckout() {
    document.getElementById('modalCheckout').style.display = 'none';
}

// PROCESA FORMULARIO, GUARDA EN MEMORIA Y CONSTRUYE FACTURA + BOTÓN WHATSAPP
function procesarCompra(event) {
    event.preventDefault();

    // Capturar datos
    datosCliente.nombre = document.getElementById('billNombre').value;
    datosCliente.cedula = document.getElementById('billCedula').value;
    datosCliente.telefono = document.getElementById('billTelefono').value;
    datosCliente.direccion = document.getElementById('billDireccion').value;
    datosCliente.metodoPago = document.getElementById('billPago').value;

    // Guardar datos en la memoria del navegador (LocalStorage) para la próxima visita
    localStorage.setItem('seeda_cliente', JSON.stringify(datosCliente));

    cerrarCheckout();
    
    const tasa = parseFloat(document.getElementById('tasaCambio').value) || 1;
    const totalUSD = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const totalVES = totalUSD * tasa;
    
    // --- CONSTRUCCIÓN DEL MENSAJE PARA WHATSAPP ---
    let textoWA = `*NUEVO PEDIDO - SEEDA STORE* 🛍️\n\n`;
    textoWA += `👤 *Cliente:* ${datosCliente.nombre}\n`;
    textoWA += `🪪 *Cédula:* ${datosCliente.cedula}\n`;
    textoWA += `📞 *Teléfono:* ${datosCliente.telefono}\n`;
    textoWA += `📍 *Dirección:* ${datosCliente.direccion}\n`;
    textoWA += `💳 *Método de Pago:* ${datosCliente.metodoPago}\n`;
    textoWA += `\n-----------------------------\n`;
    textoWA += `📦 *PRENDAS SOLICITADAS:*\n`;
    
    carrito.forEach(item => {
        textoWA += `- ${item.nombre} (${item.talla}) x${item.cantidad} -> $${(item.precio * item.cantidad).toFixed(2)}\n`;
    });
    
    textoWA += `-----------------------------\n`;
    textoWA += `💰 *TOTAL REF:* $${totalUSD.toFixed(2)}\n`;
    textoWA += `💵 *TOTAL VES (Tasa Bs. ${tasa.toFixed(2)}):* Bs. ${totalVES.toFixed(2)}`;
    
    const urlWhatsApp = `https://wa.me/${TELEFONO_TIENDA}?text=${encodeURIComponent(textoWA)}`;
    
    // RENDERIZAR VISTA DE LA FACTURA
    const divFactura = document.getElementById('seccionFactura');
    divFactura.innerHTML = `
        <div style="max-width: 650px; margin: 40px auto; border: 1px solid #000; padding: 30px; font-family: monospace; background:#fff;">
            <h1 style="text-align: center; margin-bottom: 5px; letter-spacing:2px;">SEEDA STORE</h1>
            <p style="text-align: center; margin-bottom: 20px; font-size: 12px; color:#555;">COMPROBANTE DE COMPRA DIGITAL</p>
            
            <div style="margin-bottom: 15px; font-size: 13px; line-height: 1.5;">
                <p><strong>CLIENTE:</strong> ${datosCliente.nombre.toUpperCase()}</p>
                <p><strong>CÉDULA / RIF:</strong> ${datosCliente.cedula.toUpperCase()}</p>
                <p><strong>TELÉFONO:</strong> ${datosCliente.telefono}</p>
                <p><strong>DIRECCIÓN DE ENTREGA:</strong> ${datosCliente.direccion.toUpperCase()}</p>
                <p><strong>MÉTODO DE PAGO elegido:</strong> ${datosCliente.metodoPago.toUpperCase()}</p>
                <p><strong>FECHA EMISIÓN:</strong> ${new Date().toLocaleString()}</p>
                <p><strong>TASA REF:</strong> Bs. ${tasa.toFixed(2)}</p>
            </div>
            
            <hr style="border-top: 1px dashed #000; margin: 15px 0;">
            
            <table style="width: 100%; text-align: left; font-size: 13px;">
                <thead>
                    <tr style="border-bottom: 1px solid #000;">
                        <th style="padding-bottom:8px;">Prenda (Talla)</th>
                        <th style="padding-bottom:8px;">Cant.</th>
                        <th style="padding-bottom:8px;">Precio</th>
                        <th style="padding-bottom:8px;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${carrito.map(item => `
                        <tr>
                            <td style="padding: 6px 0;">${item.nombre} (${item.talla})</td>
                            <td>${item.cantidad}</td>
                            <td>$${item.precio.toFixed(2)}</td>
                            <td>$${(item.precio * item.cantidad).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <hr style="border-top: 1px dashed #000; margin: 15px 0;">
            <div style="text-align: right; font-size: 15px; line-height: 1.6;">
                <p><strong>TOTAL EN REF:</strong> $${totalUSD.toFixed(2)}</p>
                <p><strong>TOTAL EN VES:</strong> Bs. ${totalVES.toFixed(2)}</p>
            </div>
            
            <hr style="margin-top: 20px;">
            <p style="text-align: center; font-size: 12px; font-weight: bold; color: #2563eb;">
                ⚠️ Para procesar el despacho, presiona el botón verde de abajo para enviar los detalles a nuestro WhatsApp.
            </p>
            
            <!-- BOTÓN WHATSAPP DINÁMICO -->
            <a href="${urlWhatsApp}" target="_blank" style="display:block; text-align:center; background:#25d366; color:#fff; text-decoration:none; padding:14px; margin-top:15px; border-radius:8px; font-weight:bold; font-size:15px;">
                💬 Enviar Pedido a WhatsApp
            </a>

            <button onclick="window.print()" style="margin-top:15px; padding:10px; width:100%; cursor:pointer; font-weight:bold; background:#eaeaea; border:1px solid #ccc; border-radius:6px;">🖨️ Imprimir / Guardar PDF</button>
            <button onclick="document.getElementById('seccionFactura').style.display='none'" style="margin-top:10px; padding:8px; width:100%; cursor:pointer; background:transparent; border:none; color:#666;">Volver a la Tienda</button>
        </div>
    `;

    divFactura.style.display = 'block';
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}