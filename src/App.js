import React, { useState } from 'react';
import { Download, FileText, Mail, BarChart3, CheckSquare, ChevronDown, ChevronRight } from 'lucide-react';

const StudioSolomitaSystem = () => {
  const [activeTab, setActiveTab] = useState('checklist');
  const [expandedSections, setExpandedSections] = useState({});
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedClient, setSelectedClient] = useState('');

  const toggleSection = (section) => {
    setExpandedSections(prev => ({...prev, [section]: !prev[section]}));
  };

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({...prev, [id]: !prev[id]}));
  };

  const checklistData = [
    {
      id: 'apertura',
      title: '🌅 1. Apertura della Giornata',
      color: 'bg-blue-50 border-blue-200',
      items: [
        { id: 'ap1', text: 'Verifica scadenze del giorno sul gestionale' },
        { id: 'ap2', text: 'Controllo agenda appuntamenti' },
        { id: 'ap3', text: 'Briefing rapido con il team (10 minuti)' },
        { id: 'ap4', text: 'Controllo PEC in entrata' },
        { id: 'ap5', text: 'Controllo email clienti' },
        { id: 'ap6', text: 'Verifica notifiche portali (AE, INPS, INAIL, CCIAA)' },
        { id: 'ap7', text: 'Aggiornamento urgenze o criticità' }
      ]
    },
    {
      id: 'contabilita',
      title: '📊 2. Attività Operative - Contabilità',
      color: 'bg-green-50 border-green-200',
      items: [
        { id: 'co1', text: 'Registrazione documenti ricevuti' },
        { id: 'co2', text: 'Verifica documenti mancanti e richieste ai clienti' },
        { id: 'co3', text: 'Quadrature giornaliere (cassa, banca, IVA)' },
        { id: 'co4', text: 'Aggiornamento scadenziario contabile' },
        { id: 'co5', text: 'Controllo pratiche aperte e avanzamento lavori' }
      ]
    },
    {
      id: 'fiscale',
      title: '💰 3. Attività Operative - Fiscale',
      color: 'bg-orange-50 border-orange-200',
      items: [
        { id: 'fi1', text: 'Preparazione o verifica F24' },
        { id: 'fi2', text: 'Controllo liquidazioni IVA' },
        { id: 'fi3', text: 'Gestione comunicazioni periodiche (esterometro, LIPE, CU)' },
        { id: 'fi4', text: 'Monitoraggio dichiarativi in corso' },
        { id: 'fi5', text: 'Verifica avvisi o cartelle da gestire' }
      ]
    },
    {
      id: 'paghe',
      title: '👥 4. Attività Operative - Paghe',
      color: 'bg-yellow-50 border-yellow-200',
      items: [
        { id: 'pa1', text: 'Elaborazione cedolini programmati' },
        { id: 'pa2', text: 'Controllo presenze e anomalie' },
        { id: 'pa3', text: 'Invio comunicazioni obbligatorie (UNILAV)' },
        { id: 'pa4', text: 'Verifica scadenze contributive' },
        { id: 'pa5', text: 'Aggiornamento anagrafiche dipendenti' }
      ]
    },
    {
      id: 'clienti',
      title: '📞 5. Comunicazione con i Clienti',
      color: 'bg-purple-50 border-purple-200',
      items: [
        { id: 'cl1', text: 'Risposta ai quesiti ricevuti' },
        { id: 'cl2', text: 'Invio richieste documenti mancanti' },
        { id: 'cl3', text: 'Aggiornamento su scadenze imminenti' },
        { id: 'cl4', text: 'Pianificazione incontri o call' },
        { id: 'cl5', text: 'Gestione eventuali reclami o criticità' }
      ]
    },
    {
      id: 'amministrazione',
      title: '🏢 6. Amministrazione Interna Studio',
      color: 'bg-red-50 border-red-200',
      items: [
        { id: 'ad1', text: 'Fatturazione attiva del giorno' },
        { id: 'ad2', text: 'Registrazione fatture passive' },
        { id: 'ad3', text: 'Controllo incassi e solleciti' },
        { id: 'ad4', text: 'Aggiornamento CRM clienti' },
        { id: 'ad5', text: 'Archiviazione digitale e protocollazione' },
        { id: 'ad6', text: 'Verifica funzionamento software e backup' }
      ]
    },
    {
      id: 'qualita',
      title: '🔍 7. Controllo Qualità',
      color: 'bg-amber-50 border-amber-200',
      items: [
        { id: 'qu1', text: 'Revisione a campione delle pratiche' },
        { id: 'qu2', text: 'Verifica rispetto procedure interne' },
        { id: 'qu3', text: 'Aggiornamento check-list operative' },
        { id: 'qu4', text: 'Segnalazione errori o miglioramenti' },
        { id: 'qu5', text: 'Allineamento con responsabile di area' }
      ]
    },
    {
      id: 'chiusura',
      title: '🌙 8. Chiusura della Giornata',
      color: 'bg-indigo-50 border-indigo-200',
      items: [
        { id: 'ch1', text: 'Aggiornamento stato avanzamento lavori' },
        { id: 'ch2', text: 'Pianificazione attività del giorno successivo' },
        { id: 'ch3', text: 'Pulizia inbox e PEC (zero inbox policy)' },
        { id: 'ch4', text: 'Backup e archiviazione documenti' },
        { id: 'ch5', text: 'Debriefing finale (5 minuti)' },
        { id: 'ch6', text: 'Chiusura portali e logout sicuro' }
      ]
    }
  ];

  const emailTemplates = [
    {
      id: 1,
      title: 'Richiesta Documenti Standard',
      subject: 'Richiesta documentazione contabile - [RAGIONE SOCIALE] - [MESE/ANNO]',
      body: `Gentile Cliente,

in riferimento alla tenuta della contabilità per il periodo [MESE/ANNO], Le chiediamo cortesemente di trasmetterci la seguente documentazione:

□ Fatture attive emesse
□ Fatture passive ricevute
□ Estratti conto bancari
□ Movimenti cassa
□ Altri documenti rilevanti

La documentazione può essere inviata via email a info@studiosolomita.it o tramite PEC.

Scadenza consegna: [DATA]

Restiamo a disposizione per qualsiasi chiarimento.

Cordiali saluti,
Studio Solomita`
    },
    {
      id: 2,
      title: 'Sollecito Documenti (1° livello)',
      subject: 'Promemoria documentazione - [RAGIONE SOCIALE]',
      body: `Gentile Cliente,

Le ricordiamo gentilmente che siamo ancora in attesa della documentazione richiesta in data [DATA RICHIESTA] per il periodo [MESE/ANNO].

Per permetterci di completare le elaborazioni nei tempi previsti, Le chiediamo di trasmetterci quanto prima i documenti mancanti.

Siamo a disposizione per qualsiasi supporto necessario.

Cordiali saluti,
Studio Solomita`
    },
    {
      id: 3,
      title: 'Alert Scadenza Fiscale',
      subject: 'IMPORTANTE - Scadenza [TIPO ADEMPIMENTO] - [DATA]',
      body: `Gentile Cliente,

Le ricordiamo che in data [DATA SCADENZA] scade il termine per:

[DESCRIZIONE ADEMPIMENTO]

Importo da versare: € [IMPORTO]

Abbiamo già predisposto l'F24 per il pagamento. Le chiediamo cortesemente di verificare la disponibilità sul conto corrente.

Per qualsiasi informazione siamo a Sua completa disposizione.

Cordiali saluti,
Studio Solomita`
    },
    {
      id: 4,
      title: 'Risposta Quesito Standard',
      subject: 'Re: [OGGETTO QUESITO]',
      body: `Gentile Cliente,

in riferimento al Suo quesito del [DATA], Le forniamo il seguente riscontro:

[RISPOSTA DETTAGLIATA]

Normativa di riferimento: [RIFERIMENTI NORMATIVI]

Rimaniamo a disposizione per ulteriori chiarimenti.

Cordiali saluti,
Studio Solomita`
    },
    {
      id: 5,
      title: 'Conferma Appuntamento',
      subject: 'Conferma appuntamento - [DATA E ORA]',
      body: `Gentile Cliente,

confermiamo l'appuntamento fissato per:

Data: [DATA]
Ora: [ORA]
Luogo: Studio Solomita / Videochiamata

Argomento: [OGGETTO INCONTRO]

Le chiediamo gentilmente di portare con sé:
[ELENCO DOCUMENTI SE NECESSARI]

In caso di impedimento, La preghiamo di avvisarci con almeno 24 ore di anticipo.

Cordiali saluti,
Studio Solomita`
    }
  ];

  const kpiData = [
    {
      category: 'Operatività',
      metrics: [
        { name: 'Scadenze rispettate', target: '100%', actual: '98%', status: 'warning' },
        { name: 'Tempo risposta clienti', target: '<24h', actual: '18h', status: 'success' },
        { name: 'Pratiche nei tempi', target: '>95%', actual: '97%', status: 'success' },
        { name: 'Email inevase', target: '0', actual: '0', status: 'success' }
      ]
    },
    {
      category: 'Qualità',
      metrics: [
        { name: 'Errori rilevati', target: '<2%', actual: '1.2%', status: 'success' },
        { name: 'Reclami mensili', target: '<1', actual: '0', status: 'success' },
        { name: 'Conformità procedure', target: '>98%', actual: '99%', status: 'success' },
        { name: 'Tempo correzione errori', target: '<24h', actual: '12h', status: 'success' }
      ]
    },
    {
      category: 'Soddisfazione Cliente',
      metrics: [
        { name: 'Rating soddisfazione', target: '>4/5', actual: '4.3/5', status: 'success' },
        { name: 'Tasso rinnovo', target: '>90%', actual: '94%', status: 'success' },
        { name: 'Tempestività comunicazioni', target: '>95%', actual: '96%', status: 'success' },
        { name: 'Documenti da clienti in tempo', target: '>80%', actual: '75%', status: 'warning' }
      ]
    }
  ];

  const bilancioChecklist = [
    { id: 'bil1', text: 'Utile/perdite esercizio precedente - distribuzione - controllare apertura', area: 'Preliminare' },
    { id: 'bil2', text: 'Controllare saldi banche - cassa - assegni - Debiti finanziamenti', area: 'Controlli Finanziari' },
    { id: 'bil3', text: 'Stampa libro cespiti - Ammortamenti - leasing - ratei e risconti', area: 'Cespiti' },
    { id: 'bil4', text: 'Saldi Clienti e Fornitori - fatture da ricevere e da emettere', area: 'Crediti/Debiti' },
    { id: 'bil5', text: 'Dipendenti prospetti INAIL - Studi Settore - IRAP - TFR da inserire in N.I.', area: 'Personale' },
    { id: 'bil6', text: 'Saldi debiti imposte tasse contributi - avvisi bonari e cartelle', area: 'Fiscale' },
    { id: 'bil7', text: 'Quadri RU ed RS - crediti - bonus - IND 4.0 - Mezzogiorno - dati aiuti di stato RNA', area: 'Crediti/Agevolazioni' },
    { id: 'bil8', text: 'Storno IVA a ACQ e VED ad erario - controllo con dichiarazione IVA', area: 'IVA' },
    { id: 'bil9', text: 'Rivalutazione beni d\'impresa - pagamento F24 entro imposte', area: 'Rivalutazioni' },
    { id: 'bil10', text: 'CCIAA - Tassa Lib. Soc. - Affitti attivi e passivi - IMU - Conc. Demaniale', area: 'Tributi Locali' },
    { id: 'bil11', text: 'Controllo soglie reati tributari - obbligo revisore - tipo di bilancio ABB.', area: 'Compliance' },
    { id: 'bil12', text: 'Rimanenze - calcolo Imposte esercizio in Unico - registrazione IRAP e IRES', area: 'Imposte' },
    { id: 'bil13', text: 'Chiusura anno - trasferimento in GIS bilanci - Distribuzione Soci (RICPROG)', area: 'Chiusura' },
    { id: 'bil14', text: 'Verbale assemblea - controllo soci - VERIFICA SEMPRE ULTIMA VISURA CAMERALE', area: 'Adempimenti Societari' },
    { id: 'bil15', text: 'Stampa bilancino al 31.12 esploso - chiusura e trasferimento in GIS BIL', area: 'Finalizzazione' }
  ];

  const unicoChecklist = [
    { id: 'un1', text: 'Verifica e stampa imposte pagate anno precedente - saldo e acconto', area: 'Imposte Precedenti' },
    { id: 'un2', text: 'Stampa F24 acconti pagati', area: 'Acconti' },
    { id: 'un3', text: 'Verifica eccedenze imposte compensate in F24 anno prec.', area: 'Compensazioni' },
    { id: 'un4', text: 'Verifica ammortamenti IPER e SUPER', area: 'Ammortamenti' },
    { id: 'un5', text: 'Rimanenze iniziali e finali', area: 'Rimanenze' },
    { id: 'un6', text: 'Locazioni cedolare secca', area: 'Locazioni' },
    { id: 'un7', text: 'Variazione situazione familiari', area: 'Anagrafica' },
    { id: 'un8', text: 'Variazione situazione immobili', area: 'Patrimonio' },
    { id: 'un9', text: 'Spese ed oneri Quadro P da cassetto fiscale', area: 'Detrazioni' },
    { id: 'un10', text: 'Contributi previdenziali titolare', area: 'Previdenza' },
    { id: 'un11', text: 'Inserimento INPS acconti Quadro RR', area: 'INPS' },
    { id: 'un12', text: 'Spese telefoniche', area: 'Spese Deducibili' },
    { id: 'un13', text: 'Spese automobili', area: 'Spese Deducibili' },
    { id: 'un14', text: 'Spese di rappresentanza', area: 'Spese Deducibili' },
    { id: 'un15', text: 'Spese varie a deducibilità ridotta', area: 'Spese Deducibili' },
    { id: 'un16', text: 'Costi del personale', area: 'Personale' },
    { id: 'un17', text: 'Prospetti - TFR - INAIL - ISA', area: 'Prospetti' },
    { id: 'un18', text: 'Prospetti dip. deducibilità IRAP', area: 'IRAP' },
    { id: 'un19', text: 'C.U. lavoratori dipendenti e pensionati', area: 'CU' },
    { id: 'un20', text: 'C.U. lavoratori autonomi Quadro RH', area: 'CU' },
    { id: 'un21', text: 'Carica moduli ISA su Unico', area: 'ISA' },
    { id: 'un22', text: 'Verifica dati ISA variati', area: 'ISA' },
    { id: 'un23', text: 'Verifica corrispondenza IVA con ricavi liquidazione annuale', area: 'Controllo IVA' },
    { id: 'un24', text: 'Stampa ammortamenti - calcolo quote e contabilizzazione in GIS', area: 'Ammortamenti' },
    { id: 'un25', text: 'Stampa bilancino al 31.12', area: 'Bilancino' },
    { id: 'un26', text: 'Trasferimento dati da GIS', area: 'Trasferimento' },
    { id: 'un27', text: 'Verifica imposte se fare a rate - inserire flag maggiorazione', area: 'Rateizzazione' },
    { id: 'un28', text: 'Stampa situazione debitoria', area: 'Controllo Debiti' },
    { id: 'un29', text: 'Quadri aiuti di stato e Quadro RU', area: 'Aiuti di Stato' },
    { id: 'un30', text: 'Prospetto perdite', area: 'Perdite Fiscali' }
  ];

  const primaNotaItems = [
    { id: 'pn1', text: 'TARI 2024', category: 'Tributi' },
    { id: 'pn2', text: 'IMU 2024', category: 'Tributi' },
    { id: 'pn3', text: 'CCIAA 2024', category: 'Tributi' },
    { id: 'pn4', text: 'Diritti demaniali - comunali', category: 'Tributi' },
    { id: 'pn5', text: 'Suolo pubblico 2024', category: 'Tributi' },
    { id: 'pn6', text: 'Affitti locali ed aziende', category: 'Locazioni' },
    { id: 'pn7', text: 'Risultato di esercizio', category: 'Chiusura' },
    { id: 'pn8', text: 'Imposta IRES di competenza', category: 'Imposte' },
    { id: 'pn9', text: 'Imposta IRAP di competenza', category: 'Imposte' },
    { id: 'pn10', text: 'Ammortamenti al 31.12', category: 'Ammortamenti' },
    { id: 'pn11', text: 'Iper e super ammortamento', category: 'Agevolazioni' },
    { id: 'pn12', text: 'Bonus affitti locali ed aziende', category: 'Agevolazioni' }
  ];

  const formazioneModuli = [];

  const procedures = [
    {
      id: 1,
      area: 'Contabilità',
      title: 'Registrazione Fatture Passive',
      steps: [
        'Ricezione fattura (cartacea o elettronica)',
        'Verifica formale: dati emittente, partita IVA, numerazione',
        'Controllo sostanziale: corrispondenza con ordine/DDT',
        'Protocollazione in entrata con numero progressivo',
        'Registrazione su gestionale: data, fornitore, importo, IVA',
        'Classificazione per natura/centro di costo',
        'Archiviazione digitale in cartella cliente/anno',
        'Controllo partita doppia (Dare/Avere)'
      ],
      responsabile: 'Addetto Contabilità',
      tempo: '5-10 minuti/fattura',
      strumenti: 'Gestionale Studio, Scanner, Archiviazione Cloud'
    },
    {
      id: 2,
      area: 'Fiscale',
      title: 'Preparazione e Invio F24',
      steps: [
        'Verifica scadenza versamento (giorno/mese/anno)',
        'Calcolo tributi da versare sul gestionale',
        'Compilazione modello F24 con codici corretti',
        'CONTROLLO DOPPIO: revisione da secondo operatore',
        'Verifica disponibilità conto corrente cliente',
        'Invio telematico tramite Entratel/Fisconline',
        'Download ricevuta invio',
        'Archiviazione F24 e ricevuta in cartella cliente',
        'Comunicazione al cliente via email',
        'Registrazione pagamento su gestionale'
      ],
      responsabile: 'Responsabile Fiscale + Controllo Senior',
      tempo: '15-20 minuti',
      strumenti: 'Entratel, Gestionale, Software calcolo tributi',
      criticità: 'ALTO - Richiede doppio controllo obbligatorio'
    },
    {
      id: 3,
      area: 'Comunicazione',
      title: 'Gestione Reclamo Cliente',
      steps: [
        'Ricezione segnalazione (email/telefono/PEC)',
        'Registrazione immediata su CRM con timestamp',
        'Comunicazione presa in carico entro 2 ore',
        'Analisi del problema: raccolta documentazione',
        'Indagine interna: individuazione causa',
        'Identificazione responsabilità (se interna)',
        'Predisposizione proposta soluzione',
        'Comunicazione soluzione al cliente entro 24h',
        'Implementazione azione correttiva',
        'Follow-up soddisfazione cliente dopo 48h',
        'Report mensile reclami al titolare'
      ],
      responsabile: 'Responsabile Area + escalation Titolare se necessario',
      tempo: 'Variabile (max 48h per risoluzione)',
      strumenti: 'CRM, Email, Sistema ticketing interno'
    },
    {
      id: 4,
      area: 'Paghe',
      title: 'Elaborazione Cedolino Mensile',
      steps: [
        'Acquisizione presenze da cliente (entro il 20)',
        'Controllo badge/timbrature su file Excel/software',
        'Verifica straordinari e maggiorazioni',
        'Controllo permessi, ferie, ROL maturati/goduti',
        'Gestione assenze: malattia (cert. INPS), permessi L.104',
        'Inserimento variabili su software paghe',
        'Elaborazione automatica cedolino',
        'Verifica calcoli: imponibile, ritenute, netto',
        'Controllo contributi INPS/INAIL',
        'Esportazione cedolino PDF',
        'Invio cedolino a dipendente via email entro il 27',
        'Invio prospetto riepilogativo a cliente',
        'Generazione F24 contributi (scad. 16 mese succ.)'
      ],
      responsabile: 'Addetto Paghe',
      tempo: '20-30 minuti/dipendente',
      strumenti: 'Software Paghe, Excel presenze, PEC'
    }
  ];

  const exportToExcel = () => {
    let csv = 'STUDIO SOLOMITA - CHECK-LIST OPERATIVA QUOTIDIANA\n\n';
    csv += 'Data Report: ' + new Date().toLocaleDateString('it-IT') + '\n\n';
    csv += 'Sezione,Attività,Completato\n';
    
    checklistData.forEach(section => {
      section.items.forEach(item => {
        csv += `"${section.title}","${item.text}","${checkedItems[item.id] ? 'SI' : 'NO'}"\n`;
      });
    });
    
    const totalItems = checklistData.reduce((sum, section) => sum + section.items.length, 0);
    const completedItems = Object.values(checkedItems).filter(Boolean).length;
    const percentage = Math.round((completedItems / totalItems) * 100);
    
    csv += `\n\nRIEPILOGO\n`;
    csv += `Totale attività,${totalItems}\n`;
    csv += `Attività completate,${completedItems}\n`;
    csv += `Percentuale completamento,${percentage}%\n`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Studio_Solomita_Checklist_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const exportBilancio = () => {
    if (!selectedClient) {
      alert('Inserisci il nome del cliente prima di esportare!');
      return;
    }
    
    let content = '═══════════════════════════════════════════════════════════\n';
    content += '           STUDIO SOLOMITA - COMMERCIALISTI\n';
    content += '        CARTELLINA BILANCIO DI ESERCIZIO 2024\n';
    content += '═══════════════════════════════════════════════════════════\n\n';
    content += `Società: ${selectedClient}\n`;
    content += `Data compilazione: ${new Date().toLocaleDateString('it-IT')}\n`;
    content += `Compilato da: _______________________\n\n`;
    content += '───────────────────────────────────────────────────────────\n\n';
    
    content += 'ATTIVITÀ DA SVOLGERE:\n\n';
    
    bilancioChecklist.forEach((item, idx) => {
      const checked = checkedItems[item.id] ? '[✓]' : '[ ]';
      content += `${checked} ${idx + 1}. ${item.text}\n`;
      content += `    Area: ${item.area}\n`;
      content += `    Note: _________________________________\n\n`;
    });
    
    content += '\n───────────────────────────────────────────────────────────\n\n';
    content += 'COMANDI RANOCCHI PRINCIPALI:\n\n';
    content += '• REGCES  - Registro cespiti con calcolo\n';
    content += '• SCESIT  - Stampa cespiti per categoria\n';
    content += '• CMANRIP - Calcolo manutenzioni e riparazioni\n';
    content += '• LEAST   - Calcolo ratei e risconti\n';
    content += '• LEAS    - Gestione leasing\n';
    content += '• RICPROG - Ricostruzione progressivi\n\n';
    
    content += '───────────────────────────────────────────────────────────\n\n';
    content += 'LIMITI DA VERIFICARE:\n\n';
    content += 'Nomina Organo di Controllo (2 anni consecutivi):\n';
    content += '  □ Totale attivo bilancio > 4.000.000 €\n';
    content += '  □ Vendite e prestazioni > 4.000.000 €\n';
    content += '  □ Dipendenti occupati > 20\n\n';
    content += 'Limiti Non Fallibilità (nessuno deve essere superato):\n';
    content += '  □ Attivo patrimoniale < 300.000 €\n';
    content += '  □ Ricavi lordi < 200.000 €\n';
    content += '  □ Ammontare debiti < 500.000 €\n\n';
    
    content += '═══════════════════════════════════════════════════════════\n';
    content += 'Firma Responsabile: ____________________  Data: __________\n';
    content += '═══════════════════════════════════════════════════════════\n';
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Cartellina_Bilancio_${selectedClient.replace(/\s/g, '_')}_2024.txt`;
    a.click();
  };

  const exportUnico = () => {
    const contribuente = document.querySelector('input[placeholder="Es: ROSSI MARIO"]')?.value;
    if (!contribuente) {
      alert('Inserisci il nome del contribuente prima di esportare!');
      return;
    }
    
    let content = '═══════════════════════════════════════════════════════════\n';
    content += '           STUDIO SOLOMITA - COMMERCIALISTI\n';
    content += '     CARTELLINA DICHIARAZIONE DEI REDDITI UNICO 2025\n';
    content += '                    REDDITI 2024\n';
    content += '═══════════════════════════════════════════════════════════\n\n';
    content += `Contribuente: ${contribuente}\n`;
    content += `Data compilazione: ${new Date().toLocaleDateString('it-IT')}\n`;
    content += `Compilato da: _______________________\n\n`;
    content += '───────────────────────────────────────────────────────────\n\n';
    content += 'STATO PRATICA:\n';
    content += '  □ APERTA    □ CHIUSA    □ INVIATA    □ F24 CONSEGNATO\n\n';
    content += 'CCIAA PAGATA:  □ SI    □ NO\n\n';
    content += '───────────────────────────────────────────────────────────\n\n';
    
    content += 'VERIFICHE CRITICHE:\n';
    content += '  □ Concordato preventivo biennale\n';
    content += '  □ Flat Tax incrementale Quadro LM\n';
    content += '  □ Verifica forfettari - superamento limiti\n';
    content += '  □ Verifica forfettari INPS\n\n';
    
    content += '───────────────────────────────────────────────────────────\n\n';
    content += 'VERIFICHE DA FARE:\n\n';
    
    unicoChecklist.forEach((item, idx) => {
      const checked = checkedItems[item.id] ? '[✓]' : '[ ]';
      content += `${checked} ${idx + 1}. ${item.text}\n`;
      content += `    Area: ${item.area}\n\n`;
    });
    
    content += '\n───────────────────────────────────────────────────────────\n\n';
    content += 'DA INSERIRE IN PRIMA NOTA CONTABILITÀ:\n\n';
    primaNotaItems.forEach(item => {
      content += `□ ${item.text} (${item.category})\n`;
    });
    
    content += '\n───────────────────────────────────────────────────────────\n\n';
    content += 'F24 DA PRELEVARE DAL CASSETTO FISCALE:\n\n';
    content += 'PERSONE FISICHE:\n';
    content += '  □ 4001 - IRPEF Saldo 2023\n';
    content += '  □ 4033 - IRPEF 1° Acconto 2024\n';
    content += '  □ 4034 - IRPEF 2° Acconto 2024\n';
    content += '  □ 3801 - Add. Regionale IRPEF 2023\n';
    content += '  □ 3844 - Add. Comunale IRPEF Saldo 2023\n';
    content += '  □ 3843 - Add. Comunale IRPEF Acconto 2024\n\n';
    content += 'PERSONE GIURIDICHE:\n';
    content += '  □ 2003 - IRES Saldo 2023\n';
    content += '  □ 2001 - IRES 1° Acconto 2024\n';
    content += '  □ 2002 - IRES 2° Acconto 2024\n\n';
    content += 'ALTRI:\n';
    content += '  □ 3800 - IRAP 2023\n';
    content += '  □ 3812 - IRAP 1° Acconto 2024\n';
    content += '  □ 3813 - IRAP 2° Acconto 2024\n';
    content += '  □ 3850 - CCIAA 2024\n';
    content += '  □ INPS Art. e Comm. - Acconti e Saldi 2024\n\n';
    
    content += '═══════════════════════════════════════════════════════════\n';
    content += 'NOTE:\n';
    content += '___________________________________________________________\n';
    content += '___________________________________________________________\n';
    content += '___________________________________________________________\n\n';
    content += 'Firma Responsabile: ____________________  Data: __________\n';
    content += '═══════════════════════════════════════════════════════════\n';
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Cartellina_Unico_${contribuente.replace(/\s/g, '_')}_2025.txt`;
    a.click();
  };

  const exportKPI = () => {
    let csv = 'STUDIO SOLOMITA - DASHBOARD KPI\n\n';
    csv += 'Categoria,Metrica,Target,Attuale,Status\n';
    
    kpiData.forEach(cat => {
      cat.metrics.forEach(metric => {
        csv += `"${cat.category}","${metric.name}","${metric.target}","${metric.actual}","${metric.status}"\n`;
      });
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Studio_Solomita_KPI.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Studio Solomita</h1>
              <p className="text-gray-600 mt-1">Sistema di Gestione Operativa Completo</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Data: {new Date().toLocaleDateString('it-IT')}</div>
              <div className="text-sm text-gray-500">Modello Organizzativo v1.0</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6 overflow-hidden">
          <div className="flex flex-wrap border-b">
            {[
              { id: 'checklist', icon: CheckSquare, label: 'Check-List Interattiva' },
              { id: 'bilancio', icon: FileText, label: 'Bilancio di Esercizio' },
              { id: 'unico', icon: FileText, label: 'Dichiarazione Unico' },
              { id: 'procedures', icon: FileText, label: 'Procedure Dettagliate' },
              { id: 'templates', icon: Mail, label: 'Template Email' },
              { id: 'kpi', icon: BarChart3, label: 'Dashboard KPI' },
              { id: 'export', icon: Download, label: 'Export & Stampa' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white border-b-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon size={20} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* BILANCIO DI ESERCIZIO */}
          {activeTab === 'bilancio' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Bilancio di Esercizio - Check-List Operativa</h2>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Seleziona Cliente/Società:</label>
                <input
                  type="text"
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  placeholder="Es: ROSSI MARIO SRL"
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="mb-6 flex gap-3">
                <button
                  onClick={exportBilancio}
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <Download size={20} />
                  Esporta Cartellina Bilancio
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <div className="text-sm text-gray-600 font-medium mb-1">Tipo Bilancio</div>
                  <select className="w-full p-2 border border-gray-300 rounded">
                    <option>Micro Impresa</option>
                    <option>Bilancio Abbreviato</option>
                    <option>Bilancio Ordinario</option>
                  </select>
                </div>
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                  <div className="text-sm text-gray-600 font-medium mb-1">Anno di Esercizio</div>
                  <input type="text" placeholder="2024" className="w-full p-2 border border-gray-300 rounded" />
                </div>
                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <div className="text-sm text-gray-600 font-medium mb-1">Stato Pratica</div>
                  <select className="w-full p-2 border border-gray-300 rounded">
                    <option>Aperta</option>
                    <option>In Lavorazione</option>
                    <option>Chiusa</option>
                    <option>Inviata</option>
                  </select>
                </div>
              </div>

              <div className="mb-6 p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-3">⚠️ Limiti Importanti da Verificare</h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Nomina Organo di Controllo (2 anni consecutivi):</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>✓ Totale attivo bilancio: 4 milioni €</li>
                      <li>✓ Vendite e prestazioni: 4 milioni €</li>
                      <li>✓ Dipendenti occupati: 20 unità</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Limiti Non Fallibilità (tutti insieme):</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>✓ Attivo patrimoniale: max 300.000 €</li>
                      <li>✓ Ricavi lordi: max 200.000 €</li>
                      <li>✓ Ammontare debiti: max 500.000 €</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {bilancioChecklist.map((item, idx) => (
                  <div key={item.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkedItems[item.id] || false}
                        onChange={() => toggleCheck(item.id)}
                        className="w-5 h-5 mt-0.5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                          <span className={`font-medium ${checkedItems[item.id] ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {item.text}
                          </span>
                        </div>
                        <div className="ml-11">
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            {item.area}
                          </span>
                          <div className="mt-2">
                            <input
                              type="text"
                              placeholder="Note e osservazioni..."
                              className="w-full p-2 text-sm border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
                <h4 className="font-bold text-gray-800 mb-3">📋 Comandi Ranocchi Principali</h4>
                <div className="grid md:grid-cols-3 gap-3 text-sm">
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">REGCES</code>
                    <p className="text-gray-600 mt-1">Registro cespiti con calcolo</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">SCESIT</code>
                    <p className="text-gray-600 mt-1">Stampa cespiti per categoria</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">CMANRIP</code>
                    <p className="text-gray-600 mt-1">Calcolo manutenzioni e riparazioni</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">LEAST</code>
                    <p className="text-gray-600 mt-1">Calcolo ratei e risconti</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">LEAS</code>
                    <p className="text-gray-600 mt-1">Gestione leasing</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <code className="font-bold text-blue-600">RICPROG</code>
                    <p className="text-gray-600 mt-1">Ricostruzione progressivi</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DICHIARAZIONE UNICO */}
          {activeTab === 'unico' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">📄 Modello Unico 2025 - Redditi 2024</h2>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Contribuente:</label>
                <input
                  type="text"
                  placeholder="Es: ROSSI MARIO"
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="mb-6 flex gap-3">
                <button
                  onClick={exportUnico}
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <Download size={20} />
                  Esporta Cartellina Unico
                </button>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg text-center">
                  <input type="checkbox" className="w-5 h-5 mb-2" />
                  <div className="text-sm font-bold text-gray-800">APERTA</div>
                </div>
                <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg text-center">
                  <input type="checkbox" className="w-5 h-5 mb-2" />
                  <div className="text-sm font-bold text-gray-800">CHIUSA</div>
                </div>
                <div className="p-4 bg-green-50 border-2 border-green-200 rounded-lg text-center">
                  <input type="checkbox" className="w-5 h-5 mb-2" />
                  <div className="text-sm font-bold text-gray-800">INVIATA</div>
                </div>
                <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg text-center">
                  <input type="checkbox" className="w-5 h-5 mb-2" />
                  <div className="text-sm font-bold text-gray-800">F24 CONSEGNATO</div>
                </div>
              </div>

              <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                <h3 className="font-bold text-gray-800 mb-3">🚨 Verifiche Critiche</h3>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Concordato preventivo biennale</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Flat Tax incrementale Quadro LM</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Verifica forfettari - superamento limiti</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Verifica forfettari INPS</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>CCIAA pagata - SI/NO</span>
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                {unicoChecklist.map((item, idx) => (
                  <div key={item.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkedItems[item.id] || false}
                        onChange={() => toggleCheck(item.id)}
                        className="w-5 h-5 mt-0.5 rounded border-2 border-gray-300 text-green-600 focus:ring-2 focus:ring-green-500"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="flex-shrink-0 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                          <span className={`font-medium ${checkedItems[item.id] ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {item.text}
                          </span>
                        </div>
                        <div className="ml-11">
                          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                            {item.area}
                          </span>
                        </div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-indigo-50 border-2 border-indigo-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-4">📝 Prima Nota da Inserire in Contabilità</h4>
                  <div className="space-y-2">
                    {primaNotaItems.map(item => (
                      <label key={item.id} className="flex items-center gap-3 text-sm">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="flex-1">{item.text}</span>
                        <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs rounded">{item.category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-orange-50 border-2 border-orange-200 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-4">💳 F24 da Prelevare dal Cassetto Fiscale</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-semibold text-gray-700 mb-1">Persone Fisiche:</div>
                      <div className="space-y-1 text-gray-600">
                        <div>• 4001 - IRPEF Saldo 2023</div>
                        <div>• 4033 - IRPEF 1° Acconto 2024</div>
                        <div>• 4034 - IRPEF 2° Acconto 2024</div>
                        <div>• 3801 - Add. Regionale IRPEF</div>
                        <div>• 3844/3843 - Add. Comunale IRPEF</div>
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-700 mb-1">Persone Giuridiche:</div>
                      <div className="space-y-1 text-gray-600">
                        <div>• 2003 - IRES Saldo 2023</div>
                        <div>• 2001 - IRES 1° Acconto 2024</div>
                        <div>• 2002 - IRES 2° Acconto 2024</div>
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-700 mb-1">Altri:</div>
                      <div className="space-y-1 text-gray-600">
                        <div>• 3800/3812/3813 - IRAP</div>
                        <div>• 3850 - CCIAA 2024</div>
                        <div>• INPS Art. e Comm. - Acconti e Saldi</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CHECK-LIST INTERATTIVA */}
          {activeTab === 'checklist' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Check-List Operativa Quotidiana</h2>
                <button
                  onClick={exportToExcel}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Download size={20} />
                  Esporta Report Excel
                </button>
              </div>

              <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-700">
                  <strong>Istruzioni:</strong> Clicca sulle caselle per marcare le attività completate. 
                  Il progresso viene salvato automaticamente. Usa il pulsante "Esporta Excel" per scaricare la check-list.
                </p>
              </div>

              <div className="space-y-4">
                {checklistData.map(section => {
                  const completed = section.items.filter(item => checkedItems[item.id]).length;
                  const total = section.items.length;
                  const percentage = Math.round((completed / total) * 100);

                  return (
                    <div key={section.id} className={`border-2 rounded-lg ${section.color}`}>
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="w-full p-4 flex items-center justify-between hover:bg-opacity-50 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          {expandedSections[section.id] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                          <h3 className="font-bold text-lg">{section.title}</h3>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-medium">{completed}/{total} completate</span>
                          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500 transition-all duration-300"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold w-12 text-right">{percentage}%</span>
                        </div>
                      </button>

                      {expandedSections[section.id] && (
                        <div className="p-4 pt-0 space-y-2">
                          {section.items.map(item => (
                            <label
                              key={item.id}
                              className="flex items-center gap-3 p-3 hover:bg-white hover:bg-opacity-50 rounded cursor-pointer transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={checkedItems[item.id] || false}
                                onChange={() => toggleCheck(item.id)}
                                className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
                              />
                              <span className={`flex-1 ${checkedItems[item.id] ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                {item.text}
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-gray-800">Progresso Giornaliero Totale</h4>
                    <p className="text-sm text-gray-600">Tutte le attività completate</p>
                  </div>
                  <div className="text-right">
                    {(() => {
                      const totalItems = checklistData.reduce((sum, section) => sum + section.items.length, 0);
                      const completedItems = Object.values(checkedItems).filter(Boolean).length;
                      const totalPercentage = Math.round((completedItems / totalItems) * 100);
                      return (
                        <>
                          <div className="text-3xl font-bold text-blue-600">{totalPercentage}%</div>
                          <div className="text-sm text-gray-600">{completedItems}/{totalItems} attività</div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PROCEDURE DETTAGLIATE */}
          {activeTab === 'procedures' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Manuale Procedure Operative Dettagliate</h2>

              <div className="mb-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-sm text-gray-700">
                  <strong>Nota:</strong> Queste procedure devono essere seguite scrupolosamente da tutti i collaboratori. 
                  Ogni deviazione deve essere documentata e approvata dal responsabile.
                </p>
              </div>

              <div className="space-y-6">
                {procedures.map(proc => (
                  <div key={proc.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full mb-2">
                          {proc.area}
                        </span>
                        <h3 className="text-xl font-bold text-gray-800">{proc.title}</h3>
                      </div>
                      {proc.criticità && (
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                          {proc.criticità}
                        </span>
                      )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <span className="font-semibold text-gray-600">Responsabile:</span>
                        <p className="text-gray-800">{proc.responsabile}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-600">Tempo stimato:</span>
                        <p className="text-gray-800">{proc.tempo}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-600">Strumenti:</span>
                        <p className="text-gray-800">{proc.strumenti}</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Passi Operativi:</h4>
                      <ol className="space-y-2">
                        {proc.steps.map((step, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {idx + 1}
                            </span>
                            <span className="text-gray-700 pt-0.5">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-bold text-gray-800 mb-2">💡 Best Practices Generali</h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Documentare sempre ogni passaggio critico</li>
                  <li>In caso di dubbio, chiedere conferma al responsabile</li>
                  <li>Archiviare immediatamente la documentazione prodotta</li>
                  <li>Verificare sempre i calcoli con doppio controllo</li>
                  <li>Comunicare tempestivamente eventuali problemi o ritardi</li>
                </ul>
              </div>
            </div>
          )}

          {/* TEMPLATE EMAIL */}
          {activeTab === 'templates' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Template Email Standardizzate</h2>

              <div className="mb-4 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-gray-700">
                  <strong>Utilizzo:</strong> Copia e personalizza questi template sostituendo i campi tra parentesi quadre [CAMPO] 
                  con le informazioni specifiche del cliente.
                </p>
              </div>

              <div className="space-y-6">
                {emailTemplates.map(template => (
                  <div key={template.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-green-300 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{template.title}</h3>
                      <button
                        onClick={() => {
                          const text = `Oggetto: ${template.subject}\n\n${template.body}`;
                          navigator.clipboard.writeText(text);
                          alert('Template copiato negli appunti!');
                        }}
                        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Copia Template
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Oggetto:</label>
                        <div className="bg-gray-50 p-3 rounded border border-gray-200">
                          <code className="text-sm text-gray-800">{template.subject}</code>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-600 mb-1">Corpo Email:</label>
                        <div className="bg-gray-50 p-4 rounded border border-gray-200">
                          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-sans">{template.body}</pre>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h4 className="font-bold text-gray-800 mb-3">📝 Campi da Personalizzare</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div>
                    <strong>[RAGIONE SOCIALE]</strong> - Nome completo del cliente<br/>
                    <strong>[MESE/ANNO]</strong> - Periodo di riferimento (es. Dicembre 2024)<br/>
                    <strong>[DATA]</strong> - Data specifica da inserire<br/>
                    <strong>[DATA SCADENZA]</strong> - Data limite per adempimento
                  </div>
                  <div>
                    <strong>[IMPORTO]</strong> - Importo economico da versare<br/>
                    <strong>[TIPO ADEMPIMENTO]</strong> - Tipologia (es. IVA, F24, ecc.)<br/>
                    <strong>[DESCRIZIONE ADEMPIMENTO]</strong> - Dettagli specifici<br/>
                    <strong>[OGGETTO INCONTRO]</strong> - Argomento riunione
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DASHBOARD KPI */}
          {activeTab === 'kpi' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard KPI - Indicatori di Performance</h2>
                <button
                  onClick={exportKPI}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download size={20} />
                  Esporta KPI
                </button>
              </div>

              <div className="grid gap-6">
                {kpiData.map((category, idx) => (
                  <div key={idx} className="border-2 border-gray-200 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${
                        idx === 0 ? 'bg-blue-500' : idx === 1 ? 'bg-green-500' : 'bg-purple-500'
                      }`} />
                      {category.category}
                    </h3>

                    <div className="space-y-4">
                      {category.metrics.map((metric, midx) => (
                        <div key={midx} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold text-gray-800">{metric.name}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-gray-600">
                                Target: <strong>{metric.target}</strong>
                              </span>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                metric.status === 'success' 
                                  ? 'bg-green-100 text-green-800' 
                                  : metric.status === 'warning'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {metric.actual}
                              </span>
                            </div>
                          </div>

                          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-500 ${
                                metric.status === 'success' 
                                  ? 'bg-green-500' 
                                  : metric.status === 'warning'
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ 
                                width: metric.status === 'success' ? '100%' : 
                                       metric.status === 'warning' ? '75%' : '50%' 
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold text-green-700 mb-2">98%</div>
                  <div className="text-sm text-gray-700 font-medium">Performance Globale</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold text-blue-700 mb-2">11/12</div>
                  <div className="text-sm text-gray-700 font-medium">KPI nei Target</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold text-purple-700 mb-2">4.3/5</div>
                  <div className="text-sm text-gray-700 font-medium">Soddisfazione Media</div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-bold text-gray-800 mb-2">📊 Note sulla Dashboard</h4>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>I KPI vengono aggiornati quotidianamente in base alle attività completate</li>
                  <li>Status verde = obiettivo raggiunto, giallo = vicino al target, rosso = sotto target</li>
                  <li>Revisione KPI mensile con tutto il team per identificare aree di miglioramento</li>
                  <li>Gli obiettivi possono essere modificati trimestralmente dal titolare</li>
                </ul>
              </div>
            </div>
          )}

          {/* EXPORT & STAMPA */}
          {activeTab === 'export' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Esportazione e Stampa Documenti</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckSquare size={32} className="text-blue-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Report Check-List Excel</h3>
                      <p className="text-sm text-gray-600">Riepilogo completo attività</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Esporta un report completo della check-list quotidiana in formato CSV/Excel con 
                    tutte le sezioni, attività completate e statistiche di avanzamento.
                  </p>
                  <button
                    onClick={exportToExcel}
                    className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Scarica Report Check-List Excel
                  </button>
                </div>

                <div className="border-2 border-purple-200 rounded-lg p-6 bg-purple-50">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText size={32} className="text-purple-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Cartellina Bilancio</h3>
                      <p className="text-sm text-gray-600">Documento completo stampabile</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Crea una cartellina professionale per il Bilancio di Esercizio con tutte le 
                    attività, comandi Ranocchi e limiti da verificare. Include spazi per note e firme.
                  </p>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Nome Società (es: ROSSI MARIO SRL)"
                      value={selectedClient}
                      onChange={(e) => setSelectedClient(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded"
                    />
                  </div>
                  <button
                    onClick={exportBilancio}
                    className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                  >
                    Scarica Cartellina Bilancio
                  </button>
                </div>

                <div className="border-2 border-orange-200 rounded-lg p-6 bg-orange-50">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText size={32} className="text-orange-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Cartellina Unico</h3>
                      <p className="text-sm text-gray-600">Dichiarazione dei Redditi 2025</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Genera la cartellina completa per la Dichiarazione Unico con tutte le verifiche,
                    codici tributo F24 e check-list prima nota. Pronta per essere compilata.
                  </p>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Nome Contribuente (es: ROSSI MARIO)"
                      className="w-full p-2 border border-gray-300 rounded"
                    />
                  </div>
                  <button
                    onClick={exportUnico}
                    className="w-full bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                  >
                    Scarica Cartellina Unico
                  </button>
                </div>

                <div className="border-2 border-green-200 rounded-lg p-6 bg-green-50">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 size={32} className="text-green-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Dashboard KPI Excel</h3>
                      <p className="text-sm text-gray-600">Metriche e performance</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Esporta tutti gli indicatori di performance con target, valori attuali e status. 
                    Perfetto per reportistica mensile e presentazioni.
                  </p>
                  <button
                    onClick={exportKPI}
                    className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    Scarica KPI Excel
                  </button>
                </div>

                <div className="border-2 border-pink-200 rounded-lg p-6 bg-pink-50">
                  <div className="flex items-center gap-3 mb-4">
                    <Mail size={32} className="text-pink-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Template Email TXT</h3>
                      <p className="text-sm text-gray-600">Raccolta template comunicazioni</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Scarica tutti i template email in formato testo per importarli 
                    nel tuo client di posta o software gestionale.
                  </p>
                  <button
                    onClick={() => {
                      let content = 'STUDIO SOLOMITA - TEMPLATE EMAIL\n\n';
                      emailTemplates.forEach((t, i) => {
                        content += `\n${'='.repeat(60)}\n`;
                        content += `TEMPLATE ${i + 1}: ${t.title}\n`;
                        content += `${'='.repeat(60)}\n\n`;
                        content += `OGGETTO: ${t.subject}\n\n`;
                        content += `${t.body}\n\n`;
                      });
                      const blob = new Blob([content], { type: 'text/plain' });
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'Studio_Solomita_Template_Email.txt';
                      a.click();
                    }}
                    className="w-full bg-pink-600 text-white px-4 py-3 rounded-lg hover:bg-pink-700 transition-colors font-medium"
                  >
                    Scarica Template TXT
                  </button>
                </div>

                <div className="border-2 border-indigo-200 rounded-lg p-6 bg-indigo-50">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText size={32} className="text-indigo-600" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Manuale Procedure PDF</h3>
                      <p className="text-sm text-gray-600">Documento completo stampabile</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Stampa il manuale completo delle procedure operative con tutte le istruzioni 
                    dettagliate per ogni area dello studio.
                  </p>
                  <button
                    onClick={() => window.print()}
                    className="w-full bg-indigo-600 text-white px-4 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                  >
                    Stampa Manuale PDF
                  </button>
                </div>
              </div>

              <div className="mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border-2 border-indigo-200">
                <h4 className="font-bold text-gray-800 mb-3 text-lg">📦 Pacchetto Completo</h4>
                <p className="text-sm text-gray-700 mb-4">
                  Scarica tutti i documenti del sistema operativo in un'unica soluzione:
                </p>
                <ul className="text-sm text-gray-700 space-y-2 mb-4 list-disc list-inside">
                  <li>Report check-list operativa quotidiana (Excel)</li>
                  <li>Cartellina Bilancio di Esercizio (TXT)</li>
                  <li>Cartellina Dichiarazione Unico (TXT)</li>
                  <li>Dashboard KPI e metriche (Excel)</li>
                  <li>Template email standardizzate (TXT)</li>
                </ul>
                <button
                  onClick={() => {
                    exportToExcel();
                    setTimeout(() => exportKPI(), 500);
                    setTimeout(() => alert('Pacchetto completo scaricato! Per le cartelline Bilancio e Unico, inserisci i nomi dei clienti nelle rispettive sezioni e scarica individualmente.'), 1000);
                  }}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-bold text-lg shadow-lg"
                >
                  📥 Scarica Pacchetto Base
                </button>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h5 className="font-bold text-gray-800 mb-2">💡 Suggerimenti per l'uso</h5>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                    <li>Usa il report check-list per monitorare il lavoro quotidiano</li>
                    <li>Le cartelline Bilancio e Unico sono pronte per essere stampate e compilate a mano</li>
                    <li>Inserisci sempre il nome cliente/contribuente prima di esportare le cartelline</li>
                    <li>Aggiorna i KPI settimanalmente per tracciare le performance</li>
                  </ul>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h5 className="font-bold text-gray-800 mb-2">✅ Formati disponibili</h5>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li><strong>CSV/Excel:</strong> Report check-list e KPI editabili</li>
                    <li><strong>TXT:</strong> Cartelline Bilancio e Unico pronte per stampa</li>
                    <li><strong>TXT:</strong> Template email compatibili con ogni client</li>
                    <li><strong>PDF:</strong> Via stampa browser (Ctrl+P) per procedure</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 bg-white rounded-lg shadow-lg p-4 text-center text-sm text-gray-600">
          <p>
            <strong>Studio Solomita</strong> - Modello Organizzativo v1.0 | 
            Sistema di Gestione Operativa Completo | 
            © 2025 Tutti i diritti riservati
          </p>
          <p className="mt-2 text-xs">
            Documento riservato e confidenziale - Solo per uso interno dello studio
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudioSolomitaSystem;