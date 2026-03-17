#!/bin/bash

# 🚀 Deploy script for Experiencias Tarragona
# Este script sube el MVP a Netlify (hosting gratis)

set -e

echo "🏛️ Experiencias Tarragona - Deploy Script"
echo "=========================================="

# Verificar si está instalado netlify-cli
if ! command -v netlify &> /dev/null; then
    echo "⚠️  Netlify CLI no encontrado. Instalando..."
    npm install -g netlify-cli
fi

# Login a Netlify (si no está logueado)
echo ""
echo "🔐 Verificando login en Netlify..."
netlify status || netlify login

# Deploy
echo ""
echo "📦 Subiendo sitio a Netlify..."
netlify deploy --prod --dir=. --site=experiencias-tarragona

echo ""
echo "✅ ¡Deploy completado!"
echo "🌐 Tu sitio está en: https://experiencias-tarragona.netlify.app"
echo ""
echo "Próximos pasos:"
echo "1. Configurar dominio personalizado (opcional)"
echo "2. Activar analytics en Netlify"
echo "3. Compartir URL con proveedores"
