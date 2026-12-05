// Los módulos que todavía no existen se anuncian dentro de la app, sin nombres ni códigos internos.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { prepararBase, levantarApp, crearCliente, entrar, pool } = require('./helpers');

let app;
let cliente;

before(async () => {
  await prepararBase();
  app = await levantarApp();
  cliente = crearCliente(app.base);
  await entrar(cliente, 'admin', 'Admin-2026');
});

after(async () => {
  await app.cerrar();
  await pool.end();
});

const PENDIENTES = ['/admin/recetas', '/admin/documentos', '/admin/videos', '/admin/ejecuciones'];

for (const ruta of PENDIENTES) {
  test(`${ruta} avisa que la sección está en preparación`, async () => {
    const respuesta = await cliente.get(ruta);

    assert.equal(respuesta.estado, 200);
    assert.match(respuesta.texto, /En preparación/);
  });

  test(`${ruta} no muestra nombres del equipo ni códigos de tarea`, async () => {
    const respuesta = await cliente.get(ruta);

    for (const interno of ['Francisco Puelles', 'Goran Almendra', 'Samuel Bugueño', 'T5', 'T6', 'T7', 'T8', 'RF-0']) {
      assert.ok(!respuesta.texto.includes(interno), `no debe aparecer "${interno}"`);
    }
  });
}

test('las páginas de módulos pendientes también exigen sesión', async () => {
  const anonimo = crearCliente(app.base);
  const respuesta = await anonimo.get('/admin/recetas');

  assert.equal(respuesta.estado, 302);
  assert.match(respuesta.ubicacion, /^\/login/);
});

test('el público ve el aviso de recetas en lugar de un error', async () => {
  const anonimo = crearCliente(app.base);
  const respuesta = await anonimo.get('/recetas');

  assert.equal(respuesta.estado, 200);
  assert.match(respuesta.texto, /Recetas/);
});

test('el aviso público manda a los talleres, no al panel', async () => {
  const anonimo = crearCliente(app.base);
  const respuesta = await anonimo.get('/recetas');

  assert.ok(respuesta.texto.includes('href="/talleres"'));
  assert.ok(!respuesta.texto.includes('href="/panel"'));
});

test('el menú no ofrece los módulos que todavía no existen', async () => {
  const respuesta = await cliente.get('/panel');

  for (const ruta of ['/admin/recetas', '/admin/documentos', '/admin/videos', '/admin/ejecuciones']) {
    assert.ok(!respuesta.texto.includes(`href="${ruta}"`), `el menú no debe ofrecer ${ruta}`);
  }
});

test('el menú público no ofrece el listado de recetas', async () => {
  const anonimo = crearCliente(app.base);
  const respuesta = await anonimo.get('/');

  assert.ok(!respuesta.texto.includes('href="/recetas"'));
});

test('la portada no anuncia recetas que no se pueden abrir', async () => {
  const anonimo = crearCliente(app.base);
  const respuesta = await anonimo.get('/');

  assert.ok(!respuesta.texto.includes('Recetas disponibles'));
});
