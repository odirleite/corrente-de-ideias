<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="/rss/channel/title"/> — Feed RSS</title>
        <style>
          body { margin:0; background:#0b1114; color:#cbd5e1; font-family:system-ui,-apple-system,'Segoe UI',sans-serif; line-height:1.7; }
          .wrap { max-width:720px; margin:0 auto; padding:48px 20px 64px; }
          .kicker { font-family:ui-monospace,monospace; font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:#2dd4bf; }
          h1 { color:#fff; font-size:32px; line-height:1.2; margin:8px 0 12px; }
          .lead { color:#94a3b8; margin:0 0 24px; }
          .card { background:rgba(255,255,255,.04); border:1px solid #1e293b; border-radius:12px; padding:20px; margin:0 0 32px; }
          .card h2 { color:#fff; font-size:17px; margin:0 0 8px; }
          .card p { margin:0 0 10px; font-size:15px; }
          code { font-family:ui-monospace,monospace; font-size:.9em; background:#0f172a; color:#7dd3fc; padding:2px 6px; border-radius:4px; word-break:break-all; }
          ol { margin:8px 0 0; padding-left:22px; font-size:15px; }
          li { margin:4px 0; }
          .item { border-bottom:1px solid #1e293b; padding:18px 0; }
          .item h3 { margin:0 0 4px; font-size:18px; }
          .item h3 a { color:#fff; text-decoration:none; }
          .item h3 a:hover { color:#2dd4bf; }
          .meta { font-family:ui-monospace,monospace; font-size:12px; color:#64748b; margin:0 0 6px; }
          .desc { margin:0; font-size:15px; color:#94a3b8; }
          .back { display:inline-block; margin-top:32px; color:#2dd4bf; text-decoration:none; font-weight:600; font-size:15px; }
          .back:hover { text-decoration:underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <p class="kicker">Feed RSS</p>
          <h1><xsl:value-of select="/rss/channel/title"/></h1>
          <p class="lead"><xsl:value-of select="/rss/channel/description"/></p>

          <div class="card">
            <h2>O que é esta página?</h2>
            <p>Este é o feed RSS do blog: um arquivo feito para aplicativos leitores de feed, como Feedly, Inoreader ou Thunderbird. Assinando o feed, cada guia novo aparece automaticamente no seu aplicativo, sem precisar visitar o site.</p>
            <p>Para assinar, copie este endereço e cole no seu leitor de feeds:</p>
            <p><code><xsl:value-of select="/rss/channel/link"/>rss.xml</code></p>
            <ol>
              <li>Abra seu aplicativo leitor de feeds</li>
              <li>Escolha "Adicionar feed" ou "Seguir site"</li>
              <li>Cole o endereço acima e confirme</li>
            </ol>
          </div>

          <p class="kicker">Guias mais recentes</p>
          <xsl:for-each select="/rss/channel/item">
            <div class="item">
              <p class="meta"><xsl:value-of select="pubDate"/> · <xsl:value-of select="category"/></p>
              <h3><a href="{link}"><xsl:value-of select="title"/></a></h3>
              <p class="desc"><xsl:value-of select="description"/></p>
            </div>
          </xsl:for-each>

          <a class="back" href="{/rss/channel/link}">← Voltar para o Corrente de Ideias</a>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
