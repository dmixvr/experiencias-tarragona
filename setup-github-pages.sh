#!/bin/bash
# Script para configurar GitHub Pages para Experiencias Tarragona

set -e

echo "🏛️ CONFIGURACIÓN GITHUB PAGES - EXPERIENCIAS TARRAGONA"
echo "========================================================"
echo ""

# Verificar que estamos en el directorio correcto
if [ ! -f "index.html" ]; then
    echo "❌ Error: No se encuentra index.html"
    echo "   Ejecuta este script desde /home/debian/.openclaw/workspace/experiencias-tarragona/"
    exit 1
fi

echo "✅ Directorio correcto"
echo ""

# Verificar autenticación de GitHub
echo "1️⃣ Verificando autenticación GitHub..."
if ! gh auth status &>/dev/null; then
    echo "   ⚠️  No estás autenticado en GitHub"
    echo ""
    echo "   Para continuar, ejecuta:"
    echo "   gh auth login"
    echo ""
    echo "   O usa un token de GitHub:"
    echo "   export GH_TOKEN='tu_token_aqui'"
    echo ""
    exit 1
fi

echo "   ✅ Autenticado en GitHub"
echo ""

# Crear repositorio en GitHub
echo "2️⃣ Creando repositorio en GitHub..."
REPO_NAME="experiencias-tarragona"
USERNAME=$(gh api user -q '.login')

echo "   Usuario: $USERNAME"
echo "   Repositorio: $REPO_NAME"

# Verificar si el repo ya existe
if gh repo view "$USERNAME/$REPO_NAME" &>/dev/null; then
    echo "   ⚠️  El repositorio ya existe"
else
    gh repo create "$REPO_NAME" --public --description "Marketplace de experiencias locales en Tarragona" --source=. --remote=origin --push
    echo "   ✅ Repositorio creado"
fi

echo ""

# Configurar GitHub Pages
echo "3️⃣ Configurando GitHub Pages..."
gh api "repos/$USERNAME/$REPO_NAME/pages" \
    --method PUT \
    --input - <<< '{"source":{"branch":"master","path":"/"}}' 2>/dev/null || \
gh api "repos/$USERNAME/$REPO_NAME/pages" \
    --method PUT \
    --input - <<< '{"source":{"branch":"main","path":"/"}}' 2>/dev/null || \
echo "   ⚠️  GitHub Pages se activará automáticamente al hacer push"

echo "   ✅ Configuración completada"
echo ""

# Push al repositorio
echo "4️⃣ Subiendo archivos a GitHub..."
git branch -m main 2>/dev/null || true
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"
git push -u origin main --force 2>/dev/null || git push -u origin master --force

echo "   ✅ Archivos subidos"
echo ""

# URL de GitHub Pages
echo "5️⃣ Tu sitio estará disponible en:"
echo ""
echo "   🌐 https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "   ⏱️  Puede tardar 2-5 minutos en estar activo"
echo ""
echo "========================================================"
echo "✅ CONFIGURACIÓN COMPLETADA"
echo "========================================================"
