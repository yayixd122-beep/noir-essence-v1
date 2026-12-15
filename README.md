# NOIR ESSENCE

Tienda demostrativa de perfumería con Next.js, TypeScript y Tailwind CSS. Los precios en soles son referenciales. El checkout simula el pedido en el navegador y no cobra, procesa envíos ni transmite los datos del formulario.

## Desarrollo local

Usa Node.js 26, la versión comprobada para esta preparación.

```sh
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Compilación y Vercel

```sh
npm run lint
npm run build
npm run start
```

En Vercel, selecciona **Next.js** y usa la raíz del repositorio. Los scripts y el archivo `package-lock.json` permiten usar la configuración de compilación predeterminada. La aplicación funciona sin variables de entorno ni servicios externos. [Configuración de compilaciones en Vercel](https://vercel.com/docs/builds/configure-a-build)

## Imágenes y marcas

Las 15 imágenes WebP de `public/media` se generaron para esta demostración con la herramienta de generación de imágenes de OpenAI y se sirven como archivos locales. La portada, su recorte móvil y la escena editorial son composiciones propias del proyecto. Las 12 imágenes de catálogo son representaciones ilustrativas de frascos de terceros. Algunas reproducen nombres, logotipos y rasgos del envase. Las fichas identifican las imágenes como ilustrativas.

Los términos de OpenAI describen los derechos sobre los resultados entre el usuario y OpenAI. Las marcas y los diseños de envases pertenecen a sus respectivos titulares. La generación de las imágenes no concede permisos sobre esos elementos de terceros. El uso público de las representaciones de frascos depende del contexto y de la normativa aplicable. [Términos de OpenAI](https://openai.com/policies/terms-of-use/) · [Decisión 486, artículo 157](https://cdn.www.gob.pe/uploads/document/file/1676341/Decision486.pdf.pdf?v=1613495833#page=36)
