(() => {
  const mc = document.modelContext ?? navigator.modelContext;
  if (!mc?.registerTool) return;

  const base = 'https://www.vivemundoverde.com/';
  const texto = (t) => ({ content: [{ type: 'text', text: t }] });
  const secciones = {
    plantas: '1_1_plantas.html',
    productos: '1_2_productos.html',
    talleres: '2_0_talleres.html',
    servicios: '3_0_servicios.html',
    ramos: '4_0_ramos.html'
  };

  const tools = [
    {
      name: 'datos_de_contacto',
      description: 'Devuelve la dirección, el WhatsApp y el email de Vivero Mundo Verde.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => texto('Camino General Belgrano 4470, Berazategui. WhatsApp: https://wa.me/5491168316730. Email: viveunmundoverde@gmail.com')
    },
    {
      name: 'enlace_de_seccion',
      description: 'Devuelve el enlace a una sección del vivero: plantas, productos, talleres, servicios o ramos.',
      inputSchema: {
        type: 'object',
        properties: { seccion: { type: 'string', enum: Object.keys(secciones) } },
        required: ['seccion']
      },
      execute: async ({ seccion }) => texto(
        Object.hasOwn(secciones, seccion) ? base + secciones[seccion] : 'Sección desconocida.'
      )
    }
  ];

  for (const tool of tools) {
    try {
      Promise.resolve(mc.registerTool(tool)).catch((e) => console.warn('WebMCP:', e));
    } catch (e) {
      console.warn('WebMCP:', e);
    }
  }
})();
