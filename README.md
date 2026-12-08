# 🏍️ Motoboy Barueri - Site Institucional

Site moderno, responsivo e otimizado para o serviço de motoboy/entregas em Barueri, SP.

## ✨ Características

- **⚡ Performance**: Build otimizado com Vite, CSS/JS minificados
- **📱 Responsivo**: Mobile-first, funciona em todos os dispositivos
- **♿ Acessível**: Semântico, foco visível, prefers-reduced-motion
- **🎨 Moderno**: CSS Variables, Grid/Flexbox, animações suaves
- **📊 Pronto para Analytics**: Eventos de WhatsApp trackeados
- **🔧 Fácil de manter**: Código organizado, comentado e modular

## 🚀 Início Rápido

```bash
# Instala dependências
npm install

# Inicia servidor de desenvolvimento (porta 3000)
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview
```

## 📁 Estrutura do Projeto

```
motoboy-barueri/
├── public/                 # Assets estáticos (copiados para dist/)
│   ├── favicon.ico
│   ├── sw.js              # Service Worker (PWA)
│   └── manifest.json      # PWA Manifest
├── src/
│   ├── index.html         # HTML principal
│   ├── styles/
│   │   └── main.css       # Estilos (CSS Variables, BEM-like)
│   └── scripts/
│       └── main.js        # JS modular (ES Modules)
├── dist/                  # Build de produção (gerado)
├── package.json
├── vite.config.js
└── .gitignore
```

## 🛠️ Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor dev com HMR |
| `npm run build` | Build otimizado para produção |
| `npm run preview` | Preview local do build |
| `npm run deploy` | Build + deploy no GitHub Pages |

## 🎨 Personalização

### Cores (CSS Variables)

Edite `:root` em `src/styles/main.css`:

```css
:root {
  --color-primary: #0066cc;      /* Azul principal */
  --color-primary-dark: #0052a3; /* Hover */
  --color-secondary: #25D366;    /* WhatsApp verde */
  --color-dark: #222;            /* Footer */
  --color-text: #333;            /* Texto principal */
  --color-bg: #f9f9f9;           /* Background */
}
```

### Conteúdo

- **HTML**: `src/index.html` - textos, telefone, WhatsApp
- **Imagens**: Substitua as URLs em `service-img` por suas fotos reais
- **WhatsApp**: Altere `CONFIG.whatsappNumber` em `src/scripts/main.js`

## 📦 Deploy

### GitHub Pages (Recomendado)

1. Ative GitHub Pages nas configurações do repo (source: `gh-pages` branch)
2. Rode: `npm run deploy`

### Netlify / Vercel / Cloudflare Pages

Conecte o repo e configure:
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Install command**: `npm install`

### Servidor Estático (Apache/Nginx)

Faça upload do conteúdo da pasta `dist/` para o servidor.

## 🔧 Tecnologias

- [Vite](https://vitejs.dev/) - Build tool moderna
- [Font Awesome 6](https://fontawesome.com/) - Ícones
- CSS Variables + Modern CSS (Grid, Flexbox, Clamp)
- Vanilla JS (ES Modules) - Zero dependências runtime

## 📄 Licença

MIT © Paulo Max F.

---

## 💡 Próximas Melhorias Sugeridas

- [ ] Adicionar fotos reais dos motoboys/veículos
- [ ] Implementar formulário de orçamento (Netlify Forms / Formspree)
- [ ] Adicionar Google Analytics / Meta Pixel
- [ ] Criar Service Worker completo para offline
- [ ] Adicionar schema.org LocalBusiness (SEO)
- [ ] Implementar dark mode
- [ ] Adicionar mapa de cobertura (Google Maps API)
- [ ] Sistema de depoimentos/clientes