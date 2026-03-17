# 🚀 GUÍA: Configurar GitHub Pages para Experiencias Tarragona

## Opción 1: Automática (Recomendada)

### Paso 1: Obtener Token de GitHub

1. Ve a https://github.com/settings/tokens
2. Haz clic en **"Generate new token (classic)"**
3. Pon un nombre: `Experiencias Tarragona Deploy`
4. Selecciona estos permisos:
   - ✅ `repo` (acceso completo a repositorios)
   - ✅ `workflow` (opcional, para GitHub Actions)
5. Haz clic en **"Generate token"**
6. **Copia el token** (solo se muestra una vez)

### Paso 2: Configurar el Token

```bash
export GH_TOKEN='ghp_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'
```

(Reemplaza con tu token real)

### Paso 3: Ejecutar el Script

```bash
cd /home/debian/.openclaw/workspace/experiencias-tarragona
./setup-github-pages.sh
```

---

## Opción 2: Manual (Paso a paso)

### Paso 1: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. **Repository name**: `experiencias-tarragona`
3. **Description**: `Marketplace de experiencias locales en Tarragona`
4. Selecciona **"Public"**
5. NO marques "Add a README file"
6. Haz clic en **"Create repository"**

### Paso 2: Subir Archivos

En la terminal, ejecuta:

```bash
cd /home/debian/.openclaw/workspace/experiencias-tarragona

# Configurar git (solo primera vez)
git config user.email "tu@email.com"
git config user.name "Tu Nombre"

# Renombrar rama a main
git branch -m main

# Agregar remote
git remote add origin https://github.com/TU_USUARIO/experiencias-tarragona.git

# Subir archivos
git push -u origin main
```

(Reemplaza `TU_USUARIO` con tu nombre de usuario de GitHub)

### Paso 3: Activar GitHub Pages

1. En tu repositorio de GitHub, ve a **Settings** ⚙️
2. En el menú lateral, haz clic en **Pages**
3. En **Source**, selecciona:
   - Branch: `main` (o `master`)
   - Folder: `/ (root)`
4. Haz clic en **Save**

### Paso 4: Esperar y Verificar

- ⏱️ Espera 2-5 minutos
- 🌐 Tu sitio estará en: `https://TU_USUARIO.github.io/experiencias-tarragona/`

---

## Opción 3: Usando GitHub CLI (Interactivo)

```bash
# Autenticar con GitHub
g h auth login

# Seguir las instrucciones en pantalla:
# - Selecciona "GitHub.com"
# - Selecciona "HTTPS"
# - Selecciona "Login with a web browser"
# - Copia el código y pégalo en github.com/device

# Una vez autenticado, ejecutar:
./setup-github-pages.sh
```

---

## 📋 Verificación

Una vez configurado, verifica que estos archivos estén en GitHub:

- ✅ `index.html`
- ✅ `styles.css`
- ✅ `app.js`
- ✅ `README.md`

## 🔧 Solución de Problemas

### Error: "Repository not found"
```bash
# Eliminar remote anterior y agregar nuevo
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/experiencias-tarragona.git
```

### Error: "Permission denied"
- Verifica que el token tenga permisos de `repo`
- O usa autenticación con usuario/contraseña

### El sitio no carga
- Verifica que GitHub Pages esté activado en Settings > Pages
- Asegúrate de que `index.html` esté en la raíz del repositorio
- Espera 5 minutos y recarga

---

## 🌐 URL Final

Tu sitio estará disponible en:

```
https://TU_USUARIO.github.io/experiencias-tarragona/
```

**Ejemplo**: `https://johndoe.github.io/experiencias-tarragona/`

---

## 💡 Ventajas de GitHub Pages

- ✅ **Gratis** para repositorios públicos
- ✅ **HTTPS** incluido automáticamente
- ✅ **CDN global** (rápido en todo el mundo)
- ✅ **Actualización automática** al hacer push
- ✅ **Dominio personalizado** opcional (comprar dominio aparte)

---

*Guía creada: Marzo 2025*
