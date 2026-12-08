# LeadPilot 🧭

**Sistema di lead generation B2B su n8n, a costo zero.**
Trova aziende da dati aperti, pulisce e deduplica i contatti, assegna uno score, avvisa su Telegram i lead migliori e ogni settimana genera un report PDF.

> Filosofia: **prima si valida, poi si paga.** Nessuna API a pagamento e nessun AI-scraping prima che un lead superi lo scoring di base.

## Architettura

```
 Ogni giorno 7:00 ─┐
                   ├─► Config ─► OpenStreetMap (Overpass) ─► OSM → lead
 Avvio manuale ────┘                                             │
                                                                 ▼
                                              Normalizza + Dedup + Score
                                                   │                 │
                                   score ≥ 60      ▼                 ▼   tutti
                                       Lead caldi → Telegram    Report HTML → Gotenberg → PDF
```

| Modulo | Cosa fa | Repo |
|---|---|---|
| **Fonte dati** | Query Overpass su OpenStreetMap: aziende con sito, email o telefono nella città scelta | questo repo |
| **Pulizia + scoring** | Nomi, email, telefoni `+39`, domini; unione duplicati; score 0–100 con motivazioni | [n8n-lead-cleaner](https://github.com/laino23/n8n-lead-cleaner) |
| **Avviso** | Messaggio Telegram per i lead caldi, senza doppi avvisi per 24 h | [n8n-telegram-lead-alert](https://github.com/laino23/n8n-telegram-lead-alert) |
| **Report** | PDF A4 con KPI e tabella ordinata per score | [n8n-lead-report-pdf](https://github.com/laino23/n8n-lead-report-pdf) |
| **Qualifica in chat** | Agente AI (Ollama) che parla con il lead e calcola lo score | [n8n-ai-lead-qualifier](https://github.com/laino23/n8n-ai-lead-qualifier) |

## Scoring

| Segnale | Punti |
|---|---|
| L'azienda cerca personale | +40 |
| Settore target (meccanica, logistica, ceramica, alimentare, packaging…) | +20 |
| Sito web | +15 |
| Email sul dominio aziendale (+5 se generica) | +15 |
| Telefono | +10 |

Priorità: **alta ≥ 60 · media ≥ 35 · bassa**.

## Costi

| Componente | Costo |
|---|---|
| n8n self-hosted | 0 € |
| OpenStreetMap / Overpass | 0 € (con attribuzione) |
| Telegram Bot | 0 € |
| Gotenberg (Docker) | 0 € |
| Ollama (LLM locale, opzionale) | 0 € |

## Avvio rapido

1. `docker run --rm -p 3000:3000 gotenberg/gotenberg:8`
2. n8n → **Import from file** → `workflow/leadpilot.json`
3. Nodo **Config**: scegli la città (default: Bologna).
4. Nodo **Telegram**: credenziale del bot + chat ID.
5. **Avvio manuale** per provare, poi attiva il workflow (parte ogni giorno alle 7:00).

## Dati e privacy

- I dati OpenStreetMap sono © OpenStreetMap contributors, licenza ODbL.
- LeadPilot serve a **trovare e qualificare** aziende, non a inviare email promozionali in massa: in Italia il marketing via email richiede il consenso preventivo (art. 130 Codice Privacy). Il contatto avviene tramite canali leciti (candidature, moduli, richieste in ingresso).

## Roadmap

- [x] Fonte OSM, pulizia, scoring
- [x] Avvisi Telegram
- [x] Report PDF
- [x] Agente AI di qualifica
- [ ] Salvataggio su Google Sheets / Supabase
- [ ] Segnale "cerca personale" dagli annunci di lavoro
- [ ] Dashboard dei risultati

---
**Andrii Kovalevush** · automazioni n8n e AI agent · [github.com/laino23](https://github.com/laino23)
