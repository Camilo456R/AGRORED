import { useState } from 'react';

function Factura() {

    const [id_pedido, setid_pedido] = useState('');
    const [id_pago, setid_pago] = useState('');
    const [fecha_emision, setfecha_emision] = useState('');

    // Función para enviar los datos a PHP
    async function handleSubmit(e) {

        e.preventDefault();

        const factura = {
            id_pedido: id_pedido,
            id_pago: id_pago,
            fecha_emision: fecha_emision
        };

        try {

            const respuesta = await fetch(
                'http://localhost/api_rest_agrored/factura/factura.php',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(factura)
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.error || datos.mensaje || 'Error al registrar la factura');
            }

            alert(datos.mensaje);

            // Limpiar los campos después de guardar
            setid_pedido('');
            setid_pago('');
            setfecha_emision('');

        } catch (error) {

            console.error('Error:', error);

            alert('No fue posible registrar la factura: ' + error.message);

        }

    }

    return (
        <div>

            <h1>GESTIÓN DE FACTURAS</h1>

            <h2>Registro de facturas</h2>
            <h3>Recuerda que toda factura está asociada a un pedido y a un pago que ya existan</h3>

            <form onSubmit={handleSubmit}>

                <label>ID del pedido:</label>
                <input
                    type="text"
                    value={id_pedido}
                    onChange={(e) => setid_pedido(e.target.value)}
                    required
                />

                <br /><br />

                <label>ID del pago:</label>
                <input
                    type="text"
                    value={id_pago}
                    onChange={(e) => setid_pago(e.target.value)}
                    required
                />

                <br /><br />

                <label>Fecha de emisión (AAAA-MM-DD):</label>
                <input
                    type="date"
                    value={fecha_emision}
                    onChange={(e) => setfecha_emision(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Guardar factura
                </button>

            </form>

        </div>
    );

}

export default Factura;