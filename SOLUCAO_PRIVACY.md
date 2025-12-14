# 🔧 Solução Rápida - URL da Política de Privacidade

## ❌ Problema: URL do GitHub retorna 404

Isso acontece porque o repositório ainda não está no GitHub ou o arquivo não foi enviado.

---

## ✅ SOLUÇÃO RÁPIDA (5 minutos)

### Opção 1: GitHub Gist (MAIS RÁPIDO)

**Passos:**

1. **Acesse:** https://gist.github.com
2. **Faça login** com sua conta GitHub
3. **Cole o conteúdo** do arquivo `PRIVACY_POLICY.md` no campo de texto
4. **Nome do arquivo:** `privacy-policy.md`
5. **Marque como:** "Create public gist" ✅
6. **Clique:** "Create gist"
7. **Copie a URL raw** do gist (botão "Raw" no gist criado)
8. **Use essa URL** no formulário da Chrome Web Store

**A URL será algo como:**
```
https://gist.githubusercontent.com/seu-usuario/gist-id/raw/privacy-policy.md
```

---

### Opção 2: Criar Repositório GitHub Agora

**Se você quer usar o GitHub:**

1. **Crie repositório no GitHub:**
   - Acesse: https://github.com/new
   - Nome: `cleancopy`
   - Público
   - Crie o repositório

2. **Faça push do código:**
   ```bash
   git remote add origin https://github.com/corbe/cleancopy.git
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

3. **Use a URL:**
   ```
   https://raw.githubusercontent.com/corbe/cleancopy/main/PRIVACY_POLICY.md
   ```

---

### Opção 3: Serviços Gratuitos

**GitHub Pages:**
1. Crie repositório GitHub Pages
2. Upload `PRIVACY_POLICY.md`
3. URL: `https://seu-usuario.github.io/cleancopy/privacy`

**Netlify Drop:**
1. Acesse: https://app.netlify.com/drop
2. Arraste a pasta do projeto
3. Use a URL gerada + `/PRIVACY_POLICY.md`

**Vercel:**
1. Acesse: https://vercel.com
2. Deploy do projeto
3. Use a URL gerada

---

## 🎯 RECOMENDAÇÃO PARA AGORA

**Use GitHub Gist (Opção 1)** - É o mais rápido:
- 5 minutos
- Não precisa criar repositório completo
- URL pública imediatamente
- Funciona perfeitamente para Chrome Web Store

---

## 📋 CONTEÚDO PARA COLAR NO GIST

O arquivo `PRIVACY_POLICY.md` já está pronto. Basta:
1. Abrir o arquivo
2. Copiar todo o conteúdo (Ctrl+A, Ctrl+C)
3. Colar no Gist
4. Criar como público
5. Copiar URL raw

---

**Use GitHub Gist agora e você terá a URL em 5 minutos!** 🚀

