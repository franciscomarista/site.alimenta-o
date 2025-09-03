
/**
 * Configure aqui as integrações.
 * - WHATSAPP_PHONE: número no formato internacional, sem + nem espaços. Ex.: 55011987654321
 * - GAS_SHEET_URL: URL do seu Web App (Google Apps Script) que escreve na Google Sheets
 * - GAS_DOCS_URL:  URL do seu Web App (Google Apps Script) que cria/anexa no Google Docs (opcional)
 *
 * Dica: no Apps Script, publique como Web App: Deploy > New Deployment > type Web App > Execute as: Me > Anyone with link.
 */
const SETTINGS = {
  WHATSAPP_PHONE: "5500000000000",
  GAS_SHEET_URL: "https://script.google.com/macros/s/SEU-WEB-APP-SHEET/exec",
  GAS_DOCS_URL:  "https://script.google.com/macros/s/SEU-WEB-APP-DOCS/exec"
};

/** Mapeamento de colaborador => função (auto-preenchimento) */
const COLLAB_TO_ROLE = {
  "Ana Silva": "Nutricionista",
  "Bruno Costa": "Cozinheiro",
  "Carla Moraes": "Auxiliar de Cozinha",
  "Diego Souza": "Serviços Gerais",
  "": ""
};
