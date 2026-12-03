# Mensaje para pegarle a Claude mañana

Copia todo lo que hay entre las dos líneas y pégalo en Claude Code, en el ordenador del trabajo.

---

Hola. Ayer trabajé con Claude desde casa en las webs de NormaPro y dejé todo subido a GitHub. Hoy quiero empezar a unir el trabajo a `main` con PRs, sin romper nada.

**Cómo quiero que me hables:**
- En español, muy sencillo y sin jerga.
- Ve paso a paso y pregúntame antes de hacer algo que no se pueda deshacer.

**Reglas que no se pueden saltar:**
- **Nada entra en `main` sin PR.** Nunca hagas commit ni push directo a `main`. Antonio revisa los PR.
- **Si pide autenticación**, usa las credenciales que ya tenga configuradas (Git Credential Manager o GitHub Desktop). Si no hay ninguna, dímelo para que inicie sesión yo; no pegues tokens.
- **No copies claves ni contraseñas** en ningún fichero, ni las escribas en el chat.

**Lo primero que tienes que hacer:**

1. En estos repos, ejecuta `git fetch --all --prune` y dime si hay trabajo local sin subir:
   - `store.normapro.app`
   - `api-store.normapro.app`
   - `editor.store.normapro.app`
   - `normapro-lab`
2. Lee el documento de punto de control. Está en la rama `traspaso` de `store.normapro.app`:
   ```
   git show origin/traspaso:PUNTO-DE-CONTROL-2026-12-03.md
   ```
   Es el plan de hoy. Para el detalle de cada rama, lee también `TRASPASO-PC-2026-12-03.md`, en esa misma rama.
3. Explícame en pocas líneas qué PRs hay que abrir y en qué orden, siguiendo el apartado 1 del punto de control.
4. Empieza por lo urgente:
   1. **El PR `fix/d-7-correos-diseno` → `main` en `api-store.normapro.app`** (los correos de los contactos de la web).
      - Antes de abrirlo, pasa el protocolo de Antonio en una copia aparte (worktree): `npx tsc --noEmit`, `npm test` y comprobar que arranca sin avisos de Swagger.
      - Después prepárame el texto del PR y la lista de variables que Antonio tiene que poner en el servidor. Están en el apartado 1.1 del punto de control.
   2. **El PR `fix/api-mailing-sin-ruta-test` → `main` en `normapro-lab`** (seguridad), y un mensaje corto para Antonio con lo del apartado 1.2.
5. Abre los PR con `gh` si está instalado y con sesión iniciada. Si no, dame el enlace de GitHub para crearlo yo.
6. **No unas (merge) ningún PR tú.** El merge lo hago yo o Antonio, cuando lo haya revisado.
7. Después seguimos con el resto de PRs del apartado 1.3, en ese orden, avisándome de los que chocan.

---

**Si algo no cuadra** (una rama que no existe, un test que falla, un conflicto), para y dímelo antes de seguir.
