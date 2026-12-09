import { useState } from 'react';

function Pedido() {

    const [id_pedido, setid_pedido] = useState('');
    const [id_usuario, setid_usuario] = useState('');
    const [fecha_estado, setfecha_estado] = useState('');
    const [estado, setestado] = useState('');

  // Función para enviar los datos a PHP
    async function handleSubmit(e) {

    e.preventDefault();

    const paciente = {
        id_pedido: id_pedido,
        id_usuario: id_usuario,
        fecha_estado: fecha_estado,
        estado: estado
    };

    try {

        const respuesta = await fetch(
        'http://localhost/api_rest_agrored/pedido/pedido.php',
        {
            method: 'POST',

            headers: {
            'Content-Type': 'application/json'
            },

            body: JSON.stringify(paciente)
        }
        );

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(datos.error || datos.mensaje || 'Error al registrar el pedido');
        }

        alert(datos.mensaje);

      // Limpiar los campos después de guardar
        setid_pedido('');
        setid_usuario('');
        setfecha_estado('');
        setestado('');

    } catch (error) {

        console.error('Error:', error);

        alert('No fue posible registrar el pedido: ' + error.message);

    }

    }

    return (
    <div>

        <h1>GESTIÓN DE PEDIDOS</h1>

        <h2>Registro de pedidos</h2>
        <h3>Recuerda que todo pedido esta asociado a un usuario que ya exista</h3>

        <form onSubmit={handleSubmit}>

        <label>ID Pedido:</label>
        <input
            type="text"
            value={id_pedido}
            onChange={(e) => setid_pedido(e.target.value)}
            required
        />

        <br /><br />

        <label>Id del usuario:</label>
        <input
            type="text"
            value={id_usuario}
            onChange={(e) => setid_usuario(e.target.value)}
            required
        />

        <br /><br />

        <label>Fecha de realización:</label>
        <input
            type="text"
            value={fecha_estado}
            onChange={(e) => setfecha_estado(e.target.value)}
            required
        />

        <br /><br />

        <label>Estado del producto:</label>
        <input
            type="text"
            value={estado}
            onChange={(e) => setestado(e.target.value)}
            required
        />

        <br /><br />

        <button type="submit">
            Guardar pedido
        </button>

    </form>

    </div>
    );

}

export default Pedido;