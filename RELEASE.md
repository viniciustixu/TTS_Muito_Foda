# Publicar uma atualização do app

Guia para lançar uma versão nova do **TTS muito foda** com atualização automática.
Leia isto **antes** de mexer no `version.json`.

---

## Resumo em 30 segundos

1. Aumentar a versão no app (`APP_VERSION`).
2. Rodar `python tools/make_release.py`.
3. Copiar o **zip** e o **`version.json`** gerados para esta pasta do site.
4. Adicionar a seção da versão no `versions.html`.
5. Testar e publicar.

> ⚠️ **A regra que mudou:** o `version.json` agora **precisa do `sha256`**.
> Se você trocar só o `"version"` como fazia antes, **o app não se atualiza**
> (e não avisa — ele simplesmente abre normalmente).

---

## Por que mudou (o que o app faz ao abrir)

Ao abrir, o app (3.6.0+) lê:

```
https://viniciustixu.github.io/TTS_Muito_Foda/version.json
```

- Se `version` **não for maior** que a versão instalada → abre normal.
- Se for maior, ele **exige `sha256`** e baixa o arquivo de `download`
  (ou, se não houver `download`, o `TTS_v<versao>.zip`).
- Confere tamanho + SHA-256, extrai o executável e as risadas e troca o exe.
- Se algo falhar **depois** de detectar a atualização (download/integridade/permissão),
  aparece a tela de erro: **Tentar de novo / Baixar manualmente / Continuar sem atualizar**.

É por isso que o manifesto precisa estar exato: o app confere o hash do zip.

---

## Passo 1 — Aumentar a versão no app

No repositório do app (`C:\Users\Tixu\Desktop\TTS projeto\TTS-Youtube-ElevenLabs`),
no arquivo `tts_muito_foda.py`:

```python
APP_VERSION = "3.6.0"   # troque para a versão nova, ex.: "3.6.1"
```

Essa versão é embutida no executável automaticamente pelo PyInstaller.
(Não é mais necessário usar o `rcedit`.)

---

## Passo 2 — Gerar o pacote

Ainda no repositório do app:

```powershell
python tools/make_release.py --notes "Novidade X" --notes "Correção Y"
```

Isso gera em `dist/`:

- `TTS_v<versao>.zip` → executável + risadas
- `version.json` → manifesto completo (com `sha256`, `size`, `download`)

Se o build já foi feito e você só quer regerar o pacote/manifesto:

```powershell
python tools/make_release.py --skip-build --notes "Novidade X"
```

---

## Passo 3 — Copiar para o repositório do site

Copie **os dois** arquivos para a raiz deste repositório do site:

- `TTS_v<versao>.zip`
- `version.json` (substitua o que já existe)

> O nome do zip tem que ser exatamente `TTS_v<versao>.zip`, com a **mesma versão**
> do `APP_VERSION`. O `home.html` monta o link de download usando esse nome.

> ⚠️ Copie o zip **exatamente como foi gerado**. Não recompacte nem renomeie:
> se os bytes mudarem, o `sha256` não bate e o app mostra "Download corrompido".

---

## Passo 4 — Adicionar no histórico (`versions.html`)

O histórico é **manual**. Copie o bloco de uma versão anterior, ajuste e coloque
no topo da lista (logo depois de `<div class="space-y-8">`):

```html
<!-- v3.6.0 -->
<div class="border-l-4 border-gray-600 pl-6" data-version="3.6.0">
  <div class="flex items-center gap-3 mb-3">
    <span class="bg-gray-700 text-white text-sm font-bold px-3 py-1 rounded-full">v3.6.0</span>
  </div>

  <h3 class="text-xl font-semibold text-white mb-2">Título do que mudou</h3>
  <ul class="text-gray-300 space-y-2">
    <li class="flex items-start gap-2">
      <span class="text-gray-500 mt-1">•</span>
      <span>Descrição da mudança.</span>
    </li>
  </ul>
</div>
```

- O `data-version` precisa ser **igual** ao `"version"` do `version.json`.
- O JavaScript marca sozinho qual bloco é a "Versão atual".

---

## Passo 5 — (Opcional) Atualizar o link do README

No `README.md`, atualize o link de download para o zip da versão nova.

---

## Passo 6 — Testar antes de publicar

Na raiz do repositório do site:

```powershell
python -m http.server 8734
```

Abra no navegador:

- `http://localhost:8734/home.html`
- `http://localhost:8734/versions.html`

Confira:

- o botão de download mostra a versão nova e aponta para o zip certo;
- o bloco novo aparece no histórico e está marcado como "Versão atual".

---

## Passo 7 — Publicar

Faça commit/push no repositório do site (GitHub Pages).

> **Suba o zip antes — ou junto — do `version.json`.** Se o `version.json` ficar
> no ar apontando para um zip que ainda não existe, quem abrir o app nesse
> intervalo vê erro de download.

---

## Exemplo de `version.json` gerado

```json
{
  "version": "3.6.0",
  "url": "https://viniciustixu.github.io/TTS_Muito_Foda/home",
  "download": "https://viniciustixu.github.io/TTS_Muito_Foda/TTS_v3.6.0.zip",
  "sha256": "7993f471f108f24820be3207d90e29632effbffc556a98d640d92924b0fe4dcf",
  "size": 36878850,
  "notes": ["Atualização automática ao abrir o app", "O app baixa, valida e reabre já na versão nova"],
  "mandatory": false
}
```

| Campo | Obrigatório? | Para que serve |
| --- | --- | --- |
| `version` | Sim | Versão publicada; precisa ser **maior** que a instalada |
| `sha256` | **Sim** | Hash do zip; sem ele o app **não atualiza** |
| `size` | Recomendado | Tamanho do zip (bytes); confere o download |
| `download` | Opcional | URL/nome do zip; padrão `TTS_v<versao>.zip` |
| `url` | Opcional | Página do site usada no botão "Baixar manualmente" |
| `notes` | Opcional | Informativo; o app ainda não exibe |
| `mandatory` | Opcional | Se `true`, esconde "Continuar sem atualizar" na tela de erro |

---

## Erros comuns (e o que acontece)

| Você fez | Resultado |
| --- | --- |
| Editou só `"version"` e esqueceu o `sha256` | App **não atualiza** e não avisa (abre normal) |
| Rezipou/renomeou o zip | SHA não bate → tela "Download corrompido" |
| Subiu o `version.json` sem subir o zip | HTTP 404 → tela de erro de download |
| Versão igual ou menor que a instalada | Não atualiza |
| Nome do zip diferente de `TTS_v<versao>.zip` | Download do site quebra e o padrão do app falha |
| Esqueceu de atualizar o `version.json` do site | Site e auto-update ficam na versão antiga |

---

## Primeira vez (3.5.0 → 3.6.0)

A `3.6.0` é a **primeira versão com atualização automática**. Quem está na `3.5.0`
precisa baixar **manualmente uma vez**. Da `3.6.0` em diante, atualiza sozinho.

---

## Onde ficam as coisas

- Manifesto: `https://viniciustixu.github.io/TTS_Muito_Foda/version.json`
- Zips: `https://viniciustixu.github.io/TTS_Muito_Foda/TTS_v<versao>.zip`
- Página do site: `https://viniciustixu.github.io/TTS_Muito_Foda/home`
- Log do updater (no PC do usuário): `%LOCALAPPDATA%\TTS-Muito-Foda\update\update.log`
- Config do usuário (**não é tocada**): `%APPDATA%\TTS-Muito-Foda\config.json`
