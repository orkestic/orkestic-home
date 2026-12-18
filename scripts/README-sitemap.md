# Sitemap de Orkestic

La sincronización de landings desde la plataforma puede regenerar sitemap.xml y omitir las comparativas estáticas.

Después de sincronizar cualquier landing:

1. Ejecutar desde la raíz `node scripts/build-sitemap.mjs`.
2. Comprobar con `node scripts/build-sitemap.mjs --check`.
3. Guardar y publicar el sitemap actualizado en GitHub.
4. Verificar que las portadas enlacen a /comparar/ y /en/compare/.

El script incluye las portadas, los directorios y las fichas con index.html en sus carpetas. Se ejecuta manualmente y no modifica las landings. Los enlaces de navegación se mantienen también en las landings de origen.
