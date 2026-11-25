# Currículos

Fontes em HTML dos currículos em português e inglês. Os PDFs finais ficam em `public/` e são servidos pelo botão “Baixar CV”.

## Arquivos

- `pt.html` → `public/cv-raul-pt-br.pdf`
- `en.html` → `public/cv-raul-en.pdf`

## Como regerar

Com o Microsoft Edge instalado:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$root = "C:\caminho\para\my-personal-portfolio"

& $edge --headless=new --disable-gpu --no-first-run `
  --no-default-browser-check `
  --user-data-dir="$env:TEMP\cv-profile" `
  --no-pdf-header-footer `
  --print-to-pdf="$root\public\cv-raul-pt-br.pdf" `
  "file:///$($root.Replace('\','/'))/cv/pt.html"

& $edge --headless=new --disable-gpu --no-first-run `
  --no-default-browser-check `
  --user-data-dir="$env:TEMP\cv-profile" `
  --no-pdf-header-footer `
  --print-to-pdf="$root\public\cv-raul-en.pdf" `
  "file:///$($root.Replace('\','/'))/cv/en.html"
```

O layout usa A4, margens de 11 mm × 13 mm e fontes do sistema, então não depende de internet.
