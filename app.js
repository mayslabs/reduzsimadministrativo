const STORAGE_KEY = "reduzsim_client_flow_v2";
const LEGACY_STORAGE_KEYS = ["reduzsim_client_flow_v1"];
const SESSION_KEY = "reduzsim_current_user_v2";
const GUIDANCE_COLLAPSE_KEY = "reduzsim_collapsed_guidance_v1";
const APP_VERSION = currentAppVersion();
const TASK_RECURRENCE = globalThis.ReduzSimTaskRecurrence;

const firebaseConfig = {
  apiKey: "AIzaSyAwgOrvq2QGUEPObgkAPXyG_KyJ3l-305w",
  authDomain: "reduzsim-2a6f2.firebaseapp.com",
  projectId: "reduzsim-2a6f2",
  storageBucket: "reduzsim-2a6f2.firebasestorage.app",
  messagingSenderId: "350622536875",
  appId: "1:350622536875:web:ed0f9bf3f11b32c894d3ee",
};

const DEFAULT_GOAL_SETTINGS = {
  floor: "R$ 15.000,00",
  target: "R$ 20.000,00",
  stretch: "R$ 25.000,00",
};

const BILL_FIRST_YEAR = 2026;
const BILL_CATEGORY_THEME_COLORS = [
  "#074D40", "#0A5C4D", "#0E6E5B", "#00876A", "#009B77", "#2BAA8B", "#55B9A0",
  "#7FC8B5", "#A3D6C9", "#5C5C5C", "#8A8A8A", "#B0B0B0", "#CFCFCF",
];
const DEFAULT_BILL_CATEGORIES = [
  ["bill-category-pessoal", "Pessoal", "#074D40"],
  ["bill-category-outros", "Outros", "#0A5C4D"],
  ["bill-category-aluguel", "Aluguel", "#0E6E5B"],
  ["bill-category-bni", "BNI", "#00876A"],
  ["bill-category-imposto", "Imposto", "#009B77"],
  ["bill-category-condominio", "Condomínio", "#2BAA8B"],
  ["bill-category-energia", "Energia", "#55B9A0"],
  ["bill-category-contabilidade", "Contabilidade", "#7FC8B5"],
  ["bill-category-educacao", "Educação", "#A3D6C9"],
  ["bill-category-sistema", "Sistema", "#5C5C5C"],
  ["bill-category-internet", "Internet", "#8A8A8A"],
  ["bill-category-acipa", "ACIPA", "#B0B0B0"],
].map(([id, nome, cor]) => ({ id, nome, cor }));
const BILL_CARD_INVOICE_OPTION = "__card_invoice__";
const BILL_CARD_UNCATEGORIZED_FILTER = "__card_uncategorized__";
const BILL_STATUS_OPTIONS = ["A pagar", "Pago"];
const MONTHLY_BOOLEAN_FIELDS = ["receiptSent", "receiptSigned", "remunerationSent", "guideIssued", "guideSent", "guidePaid"];
const MARKETING_CHANNELS = ["Instagram", "Facebook", "LinkedIn", "Site", "YouTube", "TikTok", "Outro"];
const MARKETING_FORMATS = ["Reels", "Carrossel", "Post", "Stories", "Vídeo", "Artigo", "Outro"];
const MARKETING_OBJECTIVES = ["Educar", "Vender", "Informar", "Autoridade"];
const MARKETING_CONTENT_STATUSES = ["Planejado", "Roteiro", "Gravação", "Edição", "Aprovação", "Agendado", "Publicado"];
const MARKETING_DIALOG_FORMATS = ["Reels", "Stories", "Post", "Carrossel", "Vídeo"];
const MARKETING_DIALOG_CHANNELS = ["Instagram", "TikTok", "YouTube", "LinkedIn"];
const MARKETING_MAX_HISTORY = 100;
const MARKETING_PIPELINE_PREVIEW_LIMIT = 5;
const MARKETING_IDEA_PREVIEW_LIMIT = 3;
const REGULARIZATION_FIXED_FIELD_KEYS = new Set([
  "clientName",
  "cpf",
  "state",
  "propertyTypes",
  "clientOrigin",
  "contractClosedDate",
  "feeValue",
]);
const DEFAULT_REGULARIZATION_FIELD_DEFINITIONS = [
  { id: "reg-field-address", label: "Endereço", type: "text", options: [], order: 10, active: true },
  { id: "reg-field-city", label: "Cidade", type: "text", options: [], order: 20, active: true },
  { id: "reg-field-phone", label: "Celular", type: "text", options: [], order: 30, active: true },
  { id: "reg-field-next-action", label: "Próxima ação", type: "textarea", options: [], order: 40, active: true },
  { id: "reg-field-notes", label: "Observações", type: "textarea", options: [], order: 50, active: true },
];
const REGULARIZATION_FIELD_TYPES = [
  ["text", "Texto curto"],
  ["textarea", "Texto longo"],
  ["number", "Número"],
  ["money", "Dinheiro"],
  ["date", "Data"],
  ["select", "Lista de opções"],
  ["boolean", "Sim ou não"],
];
const REGULARIZATION_CHECKLIST_STATES = [
  "Não iniciada",
  "Em andamento",
  "Concluída",
  "Aguardando cliente",
  "Não se aplica",
];
const REGULARIZATION_STATUS_COLORS = [
  "#0f9f84",
  "#2f80ed",
  "#8b5cf6",
  "#d89000",
  "#d64545",
  "#5f6b7a",
];

function makeId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function cloneData(value) {
  if (window.structuredClone) return window.structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

const defaultStatuses = [
  ["Contrato pago", "#009f7f"],
  ["Procuração e-CAC pendente", "#c78000"],
  ["Documentos da obra pendentes", "#2f80ed"],
  ["Aguardando engenheiro", "#7c3aed"],
  ["Dados dos trabalhadores", "#455a64"],
  ["Recibos em elaboração", "#007f68"],
  ["Recibos para assinatura", "#d14343"],
  ["CNO pendente", "#9a6b00"],
  ["eSocial em andamento", "#2563eb"],
  ["Remuneração mensal enviada", "#0f766e"],
  ["Guia emitida", "#0891b2"],
  ["Guia enviada ao cliente", "#0284c7"],
  ["Aguardando pagamento da guia", "#d14343"],
  ["Requerimento Receita", "#7c3aed"],
  ["Aguardando decisão Receita", "#9333ea"],
  ["CND emitida", "#15803d"],
  ["NF pendente", "#f97316"],
  ["Pendência do cliente", "#b91c1c"],
  ["Finalizado", "#4d4d4d"],
].map(([name, color]) => ({ id: id(), name, color }));

const CLIENT_STATUS_THEME = {
  pending: { label: "Pendência", color: "#074d40" },
  progress: { label: "Em andamento", color: "#009b77" },
  waiting: { label: "Aguardando terceiros", color: "#8fc9ba" },
  complete: { label: "Concluído", color: "#6f817c" },
};

const labelReplacements = {
  "Procuracao e-CAC pendente": "Procuração e-CAC pendente",
  "Recibos em elaboracao": "Recibos em elaboração",
  "Remuneracao mensal enviada": "Remuneração mensal enviada",
  "Aguardando decisao Receita": "Aguardando decisão Receita",
  "Pendencia do cliente": "Pendência do cliente",
  "Concluida": "Concluída",
  "Invalido": "Inválido",
  "Nao possui": "Não possui",
  "Proprietaria": "Proprietária",
  "Alvara": "Alvará",
};

const workFields = [
  "workTitle",
  "cno",
  "workResponsible",
  "workResponsiblePhone",
  "destination",
  "workType",
  "concrete",
  "state",
  "contractClosedDate",
  "startDate",
  "endDate",
  "area",
  "monthly",
  "tasks",
  "deadlines",
  "documents",
  "workersNotes",
  "workerMessages",
];

const fixedUserIds = {
  mayssa: "user-mayssa",
  contato: "user-contato",
};

const defaultUsers = [
  {
    id: fixedUserIds.mayssa,
    name: "Mayssa",
    email: "mayssa@reduzsiminss.com.br",
    role: "admin",
  },
  {
    id: fixedUserIds.contato,
    name: "Camilli",
    email: "contato@reduzsiminss.com.br",
    role: "user",
  },
];

const defaultClient = () => {
  const statusByName = Object.fromEntries(state.statuses.map((status) => [status.name, status.id]));
  const client = {
    id: id(),
    clientName: "Cliente exemplo",
    fullName: "Cliente exemplo",
    documentType: "cpf",
    cpf: "000.000.000-00",
    phone: "(63) 99999-9999",
    whatsappDdd: "63",
    infoOwner: "Cliente",
    internalOwner: state.users[0]?.id || "",
    folderPath: "C:\\Users\\...\\OneDrive\\Clientes\\Cliente exemplo",
    nextAction: "Conferir procuração e validar documentos iniciais.",
    statusIds: [
      statusByName["Procuração e-CAC pendente"],
      statusByName["Documentos da obra pendentes"],
      statusByName["Aguardando pagamento da guia"],
    ].filter(Boolean),
    workTitle: "Obra principal",
    workResponsible: "Engenheiro responsável",
    workResponsiblePhone: "(63) 99999-9999",
    destination: "Residencial",
    workType: "Construção",
    concrete: "Sim",
    state: "TO",
    contractClosedDate: "2026-01-10",
    startDate: "2026-01-01",
    endDate: "2026-03-31",
    area: "180 m2",
    monthly: [
      {
        id: id(),
        month: "2026-01",
        receiptSent: true,
        receiptSigned: true,
        remunerationSent: true,
        guideIssued: true,
        guideSent: true,
        guidePaid: false,
        notes: "Aguardando comprovante.",
      },
      {
        id: id(),
        month: "2026-02",
        receiptSent: false,
        receiptSigned: false,
        remunerationSent: false,
        guideIssued: false,
        guideSent: false,
        guidePaid: false,
        notes: "",
      },
    ],
    tasks: [
      {
        id: id(),
        title: "Confirmar acesso no e-CAC",
        ownerId: state.users[1]?.id || state.users[0]?.id || "",
        createdBy: state.users[0]?.id || "",
        createdAt: new Date().toISOString(),
        dueDate: "2026-05-20",
        status: "Pendente",
      },
    ],
    deadlines: [
      {
        id: id(),
        title: "Pagamento da guia de janeiro",
        type: "Guia",
        ownerId: state.users[0]?.id || "",
        date: "2026-05-24",
      },
    ],
    notes: [
      {
        id: id(),
        text: "Cliente pediu para tratar documentos diretamente com o engenheiro.",
        userId: state.users[0]?.id || "",
        createdAt: new Date().toISOString(),
        updatedAt: null,
      },
    ],
    history: [
      {
        id: id(),
        title: "Card criado",
        details: ["Registro inicial do cliente exemplo."],
        userId: state.users[0]?.id || "",
        type: "system",
        createdAt: new Date().toISOString(),
        updatedAt: null,
      },
    ],
    documents: [
      { id: id(), name: "Alvará", status: "Pendente", path: "" },
      { id: id(), name: "Habite-se", status: "Não possui", path: "" },
    ],
    workersNotes: "João - R$ 2.200,00 - jan/2026\nMaria - R$ 2.000,00 - jan/2026",
    workerMessages: [
      {
        id: id(),
        text: "João - R$ 2.200,00 - jan/2026\nMaria - R$ 2.000,00 - jan/2026",
        userId: state.users[0]?.id || "",
        createdAt: new Date().toISOString(),
        updatedAt: null,
      },
    ],
    feeValue: "R$ 4.500,00",
    inssOriginalValue: "",
    inssReducedValue: "",
    paymentMethod: "Pix",
    installments: "3",
    financeStatus: "Em andamento",
    clientOrigin: "Indicação",
    hasReferralCommission: "Sim",
    referralCommission: "R$ 450,00",
    referrer: "Indicador exemplo",
    commissionPaid: "Não",
    financeNotes: "",
    financeMessages: [
      {
        id: id(),
        text: "Primeira parcela paga.",
        userId: state.users[0]?.id || "",
        createdAt: new Date().toISOString(),
        updatedAt: null,
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return client;
};

let state;
state = loadState();
let currentUser = null;
let activeClient = null;
let clientSaveInFlight = null;
let clientViewNeedsRender = false;
let activeRegularization = null;
let activeClientQuickFilter = "active";
let activeClientSortKey = "created";
let activeClientSortDirection = "desc";
let activeClientWorkFilter = "all";
let activeClientNoteSearch = "";
let newClientNotePinned = false;
let activeRegularizationQuickFilter = "active";
let activeRegularizationViewMode = "compact";
let activeRegularizationManagerType = "";
let activeTaskDate = new Date();
let taskEditorValidation = null;
const expandedOverdueOwners = new Set();
let movingOverdueTasks = false;
let activeMarketingDate = new Date();
let activeMarketingItemId = "";
let activeMarketingDraftKind = "content";
let activeMarketingIdeaObjective = "";
let activeMarketingTaskDrafts = [];
let activeMarketingExpandedTaskId = "";
let activeMarketingTaskNoteIds = new Set();
let activeMarketingHistoryExpanded = true;
let expandedMarketingIdeas = false;
let expandedMarketingStages = new Set();
let marketingDragSuppressClick = false;
let activeDataDrilldown = null;
let activeGoalsYear = String(new Date().getFullYear());
let activeGoalsMonth = currentMonthKey();
let [activeBillsYear, activeBillsMonth] = currentMonthKey().split("-");
let activeBillsStatusFilter = "";
let activeBillsCategoryFilter = "";
const expandedBillInvoiceIds = new Set();
const billInvoiceFilters = new Map();
const billInvoiceDraftDates = new Map();
let activeBillInvoiceItemEditKey = "";
let activeBillCategoryPalette = "";
let newBillCategoryColor = BILL_CATEGORY_THEME_COLORS[4];
let collapsedGuidanceIds = new Set(loadCollapsedGuidanceIds());
let updatesImportantOnly = false;
let taskMineOnly = false;
let advancedClientFiltersOpen = false;
let visibleHistoryCount = 20;
let activeHistoryFilter = "all";
let activeSyncIssue = null;
let privacyModeEnabled = false;
let privacyVisualSeed = 0;
const expandedUpdateIds = new Set();
const collapsedUpdateDays = new Set();
const expandedPastUpdateDays = new Set();
const expandedTaskCardIds = new Set();
const expandedCompletedTaskGroups = new Set();
const collapsedTaskPanels = new Set();
let activeTaskDrawerKey = "";
let activeTaskDrawerDraft = null;
let firebaseApp = null;
let firebaseAuth = null;
let cloudSaveTimer = null;
let isApplyingCloudState = false;
let cloudPollTimer = null;
let cloudSaveInFlight = false;
let cloudChangeGeneration = 0;
let cloudSessionUser = null;
let lastCloudStateJson = "";

const el = {
  loginView: document.getElementById("loginView"),
  appView: document.getElementById("appView"),
  loginForm: document.getElementById("loginForm"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  loginError: document.getElementById("loginError"),
  loginStatus: document.getElementById("loginStatus"),
  repairAccessButton: document.getElementById("repairAccessButton"),
  currentUserAvatar: document.getElementById("currentUserAvatar"),
  currentUserLabel: document.getElementById("currentUserLabel"),
  systemVersionLabel: document.getElementById("systemVersionLabel"),
  logoutButton: document.getElementById("logoutButton"),
  privacyToolbar: document.getElementById("privacyToolbar"),
  privacyToggleButton: document.getElementById("privacyToggleButton"),
  privacyToggleLabel: document.getElementById("privacyToggleLabel"),
  clientsTopbar: document.getElementById("clientsTopbar"),
  newClientButton: document.getElementById("newClientButton"),
  newRegularizationButton: document.getElementById("newRegularizationButton"),
  metricsGrid: document.getElementById("metricsGrid"),
  attentionPanel: document.getElementById("attentionPanel"),
  quickInternalTaskButton: document.getElementById("quickInternalTaskButton"),
  addInternalTaskButton: document.getElementById("addInternalTaskButton"),
  addMeetingButton: document.getElementById("addMeetingButton"),
  tasksEyebrow: document.getElementById("tasksEyebrow"),
  taskOverview: document.getElementById("taskOverview"),
  previousTaskPeriodButton: document.getElementById("previousTaskPeriodButton"),
  nextTaskPeriodButton: document.getElementById("nextTaskPeriodButton"),
  todayTaskButton: document.getElementById("todayTaskButton"),
  taskPeriodLabel: document.getElementById("taskPeriodLabel"),
  taskWeekOutsideSummary: document.getElementById("taskWeekOutsideSummary"),
  taskOverdueJump: document.getElementById("taskOverdueJump"),
  taskOverdueWorkspace: document.getElementById("taskOverdueWorkspace"),
  taskOverdueStatus: document.getElementById("taskOverdueStatus"),
  taskSearchInput: document.getElementById("taskSearchInput"),
  taskOwnerFilter: document.getElementById("taskOwnerFilter"),
  taskClientFilter: document.getElementById("taskClientFilter"),
  taskStatusFilter: document.getElementById("taskStatusFilter"),
  taskMineFilterButton: document.getElementById("taskMineFilterButton"),
  taskCenterList: document.getElementById("taskCenterList"),
  taskDetailOverlay: document.getElementById("taskDetailOverlay"),
  taskDetailDrawer: document.getElementById("taskDetailDrawer"),
  addMarketingIdeaButton: document.getElementById("addMarketingIdeaButton"),
  addMarketingContentButton: document.getElementById("addMarketingContentButton"),
  marketingSearchInput: document.getElementById("marketingSearchInput"),
  marketingOwnerFilter: document.getElementById("marketingOwnerFilter"),
  marketingChannelFilter: document.getElementById("marketingChannelFilter"),
  marketingWorkspace: document.getElementById("marketingWorkspace"),
  tasksTodayBadge: document.getElementById("tasksTodayBadge"),
  tasksNewBadge: document.getElementById("tasksNewBadge"),
  updatesUnreadBadge: document.getElementById("updatesUnreadBadge"),
  updatesSummary: document.getElementById("updatesSummary"),
  markAllUpdatesReadButton: document.getElementById("markAllUpdatesReadButton"),
  updatesSearchInput: document.getElementById("updatesSearchInput"),
  updatesReadFilter: document.getElementById("updatesReadFilter"),
  updatesPeriodFilter: document.getElementById("updatesPeriodFilter"),
  updatesUserFilter: document.getElementById("updatesUserFilter"),
  updatesTypeFilter: document.getElementById("updatesTypeFilter"),
  updatesImportantFilterButton: document.getElementById("updatesImportantFilterButton"),
  updatesList: document.getElementById("updatesList"),
  updatesAside: document.getElementById("updatesAside"),
  addGuidanceButton: document.getElementById("addGuidanceButton"),
  guidanceQuestionInput: document.getElementById("guidanceQuestionInput"),
  searchGuidanceButton: document.getElementById("searchGuidanceButton"),
  guidanceAnswer: document.getElementById("guidanceAnswer"),
  guidancePendingPanel: document.getElementById("guidancePendingPanel"),
  guidanceSearchInput: document.getElementById("guidanceSearchInput"),
  guidanceStageFilter: document.getElementById("guidanceStageFilter"),
  guidanceStatusFilter: document.getElementById("guidanceStatusFilter"),
  guidanceLibrary: document.getElementById("guidanceLibrary"),
  dataPeriodFilter: document.getElementById("dataPeriodFilter"),
  dataServiceFilter: document.getElementById("dataServiceFilter"),
  dataWorkStatusFilter: document.getElementById("dataWorkStatusFilter"),
  dataStateFilter: document.getElementById("dataStateFilter"),
  dataDestinationFilter: document.getElementById("dataDestinationFilter"),
  dataDocumentFilter: document.getElementById("dataDocumentFilter"),
  dataOriginFilter: document.getElementById("dataOriginFilter"),
  exportDataButton: document.getElementById("exportDataButton"),
  dataSummary: document.getElementById("dataSummary"),
  dataQualityPanel: document.getElementById("dataQualityPanel"),
  dataPanels: document.getElementById("dataPanels"),
  dataTicketPanels: document.getElementById("dataTicketPanels"),
  dataReportFooter: document.getElementById("dataReportFooter"),
  dataDrilldown: document.getElementById("dataDrilldown"),
  goalsYearSelect: document.getElementById("goalsYearSelect"),
  goalsMonthSelect: document.getElementById("goalsMonthSelect"),
  goalsPeriodLabel: document.getElementById("goalsPeriodLabel"),
  goalsPrevMonthButton: document.getElementById("goalsPrevMonthButton"),
  goalsNextMonthButton: document.getElementById("goalsNextMonthButton"),
  editGoalsButton: document.getElementById("editGoalsButton"),
  goalsSummary: document.getElementById("goalsSummary"),
  goalsMonthlyGrid: document.getElementById("goalsMonthlyGrid"),
  goalsPerformancePanel: document.getElementById("goalsPerformancePanel"),
  goalsContractsTitle: document.getElementById("goalsContractsTitle"),
  goalsContractsList: document.getElementById("goalsContractsList"),
  goalsMissingData: document.getElementById("goalsMissingData"),
  billsPrevMonthButton: document.getElementById("billsPrevMonthButton"),
  billsNextMonthButton: document.getElementById("billsNextMonthButton"),
  billsPeriodLabel: document.getElementById("billsPeriodLabel"),
  exportBillsButton: document.getElementById("exportBillsButton"),
  copyPreviousBillsButton: document.getElementById("copyPreviousBillsButton"),
  manageBillCategoriesButton: document.getElementById("manageBillCategoriesButton"),
  manageBillCategoriesFromChartButton: document.getElementById("manageBillCategoriesFromChartButton"),
  addBillButton: document.getElementById("addBillButton"),
  billsSummary: document.getElementById("billsSummary"),
  billsAlert: document.getElementById("billsAlert"),
  billsSearchInput: document.getElementById("billsSearchInput"),
  billsTableBody: document.getElementById("billsTableBody"),
  billsCategoryChart: document.getElementById("billsCategoryChart"),
  billCategoriesDialog: document.getElementById("billCategoriesDialog"),
  closeBillCategoriesButton: document.getElementById("closeBillCategoriesButton"),
  finishBillCategoriesButton: document.getElementById("finishBillCategoriesButton"),
  newBillCategoryColorButton: document.getElementById("newBillCategoryColorButton"),
  newBillCategoryName: document.getElementById("newBillCategoryName"),
  createBillCategoryButton: document.getElementById("createBillCategoryButton"),
  newBillCategoryError: document.getElementById("newBillCategoryError"),
  newBillCategoryPalette: document.getElementById("newBillCategoryPalette"),
  billCategoriesCount: document.getElementById("billCategoriesCount"),
  billCategoriesList: document.getElementById("billCategoriesList"),
  searchInput: document.getElementById("searchInput"),
  clientOrderSelect: document.getElementById("clientOrderSelect"),
  regularizationSearchInput: document.getElementById("regularizationSearchInput"),
  regularizationMetricsGrid: document.getElementById("regularizationMetricsGrid"),
  regularizationStatusFilter: document.getElementById("regularizationStatusFilter"),
  regularizationSort: document.getElementById("regularizationSort"),
  regularizationCompactModeButton: document.getElementById("regularizationCompactModeButton"),
  regularizationDetailedModeButton: document.getElementById("regularizationDetailedModeButton"),
  regularizationList: document.getElementById("regularizationList"),
  regularizationDialog: document.getElementById("regularizationDialog"),
  regularizationDialogTitle: document.getElementById("regularizationDialogTitle"),
  regularizationDynamicFields: document.getElementById("regularizationDynamicFields"),
  regularizationActiveStatuses: document.getElementById("regularizationActiveStatuses"),
  regularizationStatusPicker: document.getElementById("regularizationStatusPicker"),
  toggleRegularizationStatusPicker: document.getElementById("toggleRegularizationStatusPicker"),
  manageRegularizationFieldsButton: document.getElementById("manageRegularizationFieldsButton"),
  manageRegularizationStatusesButton: document.getElementById("manageRegularizationStatusesButton"),
  linkRegularizationToInssButton: document.getElementById("linkRegularizationToInssButton"),
  regularizationChecklistList: document.getElementById("regularizationChecklistList"),
  addRegularizationChecklistButton: document.getElementById("addRegularizationChecklistButton"),
  regularizationTasksList: document.getElementById("regularizationTasksList"),
  regularizationDeadlinesList: document.getElementById("regularizationDeadlinesList"),
  addRegularizationTaskButton: document.getElementById("addRegularizationTaskButton"),
  addRegularizationDeadlineButton: document.getElementById("addRegularizationDeadlineButton"),
  regularizationFinanceMessages: document.getElementById("regularizationFinanceMessages"),
  regularizationHistoryAdminControls: document.getElementById("regularizationHistoryAdminControls"),
  regularizationHistoryText: document.getElementById("regularizationHistoryText"),
  addRegularizationHistoryButton: document.getElementById("addRegularizationHistoryButton"),
  regularizationHistoryList: document.getElementById("regularizationHistoryList"),
  saveRegularizationButton: document.getElementById("saveRegularizationButton"),
  deleteRegularizationButton: document.getElementById("deleteRegularizationButton"),
  regularizationManagerDialog: document.getElementById("regularizationManagerDialog"),
  regularizationManagerTitle: document.getElementById("regularizationManagerTitle"),
  regularizationManagerBody: document.getElementById("regularizationManagerBody"),
  addRegularizationManagerItem: document.getElementById("addRegularizationManagerItem"),
  ownerFilter: document.getElementById("ownerFilter"),
  stateFilter: document.getElementById("stateFilter"),
  moreFiltersButton: document.getElementById("moreFiltersButton"),
  advancedClientFilters: document.getElementById("advancedClientFilters"),
  workStateFilter: document.getElementById("workStateFilter"),
  taskAlertFilter: document.getElementById("taskAlertFilter"),
  deadlineAlertFilter: document.getElementById("deadlineAlertFilter"),
  financeFilter: document.getElementById("financeFilter"),
  monthlyPendingFilter: document.getElementById("monthlyPendingFilter"),
  nextActionFilter: document.getElementById("nextActionFilter"),
  compactView: document.getElementById("compactView"),
  clientDialog: document.getElementById("clientDialog"),
  clientDialogTitle: document.getElementById("clientDialogTitle"),
  clientDialogHeaderStatuses: document.getElementById("clientDialogHeaderStatuses"),
  clientDialogMeta: document.getElementById("clientDialogMeta"),
  copyClientDocumentButton: document.getElementById("copyClientDocumentButton"),
  clientDocumentCopyStatus: document.getElementById("clientDocumentCopyStatus"),
  copyClientCnoButton: document.getElementById("copyClientCnoButton"),
  clientCnoCopyStatus: document.getElementById("clientCnoCopyStatus"),
  clientTasksTabCount: document.getElementById("clientTasksTabCount"),
  clientNotesTabCount: document.getElementById("clientNotesTabCount"),
  clientDestinationSelection: document.getElementById("clientDestinationSelection"),
  clientDestinationToggle: document.getElementById("clientDestinationToggle"),
  clientDestinationMenu: document.getElementById("clientDestinationMenu"),
  clientWorkDuration: document.getElementById("clientWorkDuration"),
  clientSummaryPending: document.getElementById("clientSummaryPending"),
  deleteClientButton: document.getElementById("deleteClientButton"),
  saveClientButton: document.getElementById("saveClientButton"),
  openStatusPicker: document.getElementById("openStatusPicker"),
  addStatusFromSummary: document.getElementById("addStatusFromSummary"),
  activeStatusCount: document.getElementById("activeStatusCount"),
  statusPickerToggleLabel: document.getElementById("statusPickerToggleLabel"),
  activeStatusList: document.getElementById("activeStatusList"),
  inssReductionSummary: document.getElementById("inssReductionSummary"),
  inssReductionResults: document.getElementById("inssReductionResults"),
  operationalChecklist: document.getElementById("operationalChecklist"),
  statusPicker: document.getElementById("statusPicker"),
  generateMonthsButton: document.getElementById("generateMonthsButton"),
  addMonthButton: document.getElementById("addMonthButton"),
  monthlyRangeSummary: document.getElementById("monthlyRangeSummary"),
  monthlyProgressList: document.getElementById("monthlyProgressList"),
  monthlyTable: document.querySelector("#monthlyTable tbody"),
  addTaskButton: document.getElementById("addTaskButton"),
  clientTaskFilters: document.getElementById("clientTaskFilters"),
  tasksList: document.getElementById("tasksList"),
  addDeadlineButton: document.getElementById("addDeadlineButton"),
  deadlinesList: document.getElementById("deadlinesList"),
  addDocumentButton: document.getElementById("addDocumentButton"),
  documentsList: document.getElementById("documentsList"),
  newNoteText: document.getElementById("newNoteText"),
  newNoteAuthor: document.getElementById("newNoteAuthor"),
  newNoteAuthorError: document.getElementById("newNoteAuthorError"),
  newNotePinButton: document.getElementById("newNotePinButton"),
  addNoteButton: document.getElementById("addNoteButton"),
  pinnedNotesSection: document.getElementById("pinnedNotesSection"),
  pinnedNotesList: document.getElementById("pinnedNotesList"),
  notesHistoryCount: document.getElementById("notesHistoryCount"),
  noteSearchInput: document.getElementById("noteSearchInput"),
  notesList: document.getElementById("notesList"),
  historyAdminControls: document.getElementById("historyAdminControls"),
  newHistoryText: document.getElementById("newHistoryText"),
  addHistoryButton: document.getElementById("addHistoryButton"),
  historyFilters: document.getElementById("historyFilters"),
  historyList: document.getElementById("historyList"),
  newFinanceMessageText: document.getElementById("newFinanceMessageText"),
  addFinanceMessageButton: document.getElementById("addFinanceMessageButton"),
  financeMessagesList: document.getElementById("financeMessagesList"),
  referrerField: document.getElementById("referrerField"),
  hasReferralCommissionField: document.getElementById("hasReferralCommissionField"),
  referralCommissionValueField: document.getElementById("referralCommissionValueField"),
  commissionPaidField: document.getElementById("commissionPaidField"),
  addStatusButton: document.getElementById("addStatusButton"),
  statusManager: document.getElementById("statusManager"),
  addUserButton: document.getElementById("addUserButton"),
  userManager: document.getElementById("userManager"),
  accountName: document.getElementById("accountName"),
  accountEmail: document.getElementById("accountEmail"),
  accountRole: document.getElementById("accountRole"),
  accountPassword: document.getElementById("accountPassword"),
  accountPasswordConfirm: document.getElementById("accountPasswordConfirm"),
  saveAccountPasswordButton: document.getElementById("saveAccountPasswordButton"),
  accountMessage: document.getElementById("accountMessage"),
  marketingDialog: document.getElementById("marketingDialog"),
  marketingForm: document.getElementById("marketingForm"),
  marketingDialogTitle: document.getElementById("marketingDialogTitle"),
  marketingDialogSubtitle: document.getElementById("marketingDialogSubtitle"),
  marketingDialogHistorySummary: document.getElementById("marketingDialogHistorySummary"),
  closeMarketingDialogButton: document.getElementById("closeMarketingDialogButton"),
  cancelMarketingDialogButton: document.getElementById("cancelMarketingDialogButton"),
  deleteMarketingItemButton: document.getElementById("deleteMarketingItemButton"),
  saveMarketingDraftButton: document.getElementById("saveMarketingDraftButton"),
  saveMarketingItemButton: document.getElementById("saveMarketingItemButton"),
  marketingTitleInput: document.getElementById("marketingTitleInput"),
  marketingDescriptionInput: document.getElementById("marketingDescriptionInput"),
  marketingPillarInput: document.getElementById("marketingPillarInput"),
  marketingFormatInput: document.getElementById("marketingFormatInput"),
  marketingFormatChoices: document.getElementById("marketingFormatChoices"),
  marketingChannelInput: document.getElementById("marketingChannelInput"),
  marketingChannelPicker: document.getElementById("marketingChannelPicker"),
  marketingChannelSummary: document.getElementById("marketingChannelSummary"),
  marketingChannelClearButton: document.getElementById("marketingChannelClearButton"),
  marketingChannelDoneButton: document.getElementById("marketingChannelDoneButton"),
  marketingClientInput: document.getElementById("marketingClientInput"),
  marketingClientField: document.getElementById("marketingClientField"),
  marketingProductionSection: document.getElementById("marketingProductionSection"),
  marketingOwnerInput: document.getElementById("marketingOwnerInput"),
  marketingContentStatusInput: document.getElementById("marketingContentStatusInput"),
  marketingPriorityInput: document.getElementById("marketingPriorityInput"),
  marketingPriorityChoices: document.getElementById("marketingPriorityChoices"),
  marketingProductionDateInput: document.getElementById("marketingProductionDateInput"),
  marketingPublishDateInput: document.getElementById("marketingPublishDateInput"),
  marketingPublishTimeInput: document.getElementById("marketingPublishTimeInput"),
  marketingContentDetails: document.getElementById("marketingContentDetails"),
  marketingFreeScriptInput: document.getElementById("marketingFreeScriptInput"),
  marketingCaptionInput: document.getElementById("marketingCaptionInput"),
  marketingAssetLinkInput: document.getElementById("marketingAssetLinkInput"),
  marketingTasksSection: document.getElementById("marketingTasksSection"),
  marketingTaskCount: document.getElementById("marketingTaskCount"),
  marketingTaskList: document.getElementById("marketingTaskList"),
  addMarketingTaskButton: document.getElementById("addMarketingTaskButton"),
  marketingHistorySection: document.getElementById("marketingHistorySection"),
  toggleMarketingHistoryButton: document.getElementById("toggleMarketingHistoryButton"),
  marketingHistoryList: document.getElementById("marketingHistoryList"),
  simpleDialog: document.getElementById("simpleDialog"),
  simpleDialogTitle: document.getElementById("simpleDialogTitle"),
  simpleDialogSubtitle: document.getElementById("simpleDialogSubtitle"),
  simpleDialogBody: document.getElementById("simpleDialogBody"),
  simpleDialogFooterNote: document.getElementById("simpleDialogFooterNote"),
  simpleDialogSave: document.getElementById("simpleDialogSave"),
};

bootstrap();

function bootstrap() {
  bindEvents();
  if (window.ReduzSimDemo?.active) {
    loadCloudState().then(showApp).catch((error) => {
      console.error(error);
      el.loginView.hidden = false;
      el.loginStatus.textContent = "Não foi possível abrir a demonstração. Recarregue a página.";
    });
    return;
  }
  if (initializeFirebaseServices()) {
    el.loginStatus.textContent = "Conectando ao acesso seguro...";
    firebaseAuth.onAuthStateChanged(async (firebaseUser) => {
      if (!firebaseUser) {
        stopCloudStateListener();
        sessionStorage.removeItem(SESSION_KEY);
        currentUser = null;
        await window.ReduzSimCloud?.logout();
        window.location.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }

      try {
        await loadCloudState();
        currentUser = state.users.find((user) => user.id === cloudSessionUser?.id)
          || userForFirebaseUser(firebaseUser);
        if (!currentUser) {
          await firebaseAuth.signOut();
          el.loginError.hidden = false;
          el.loginStatus.textContent = "Este e-mail nÃ£o estÃ¡ autorizado neste sistema.";
          return;
        }
        sessionStorage.setItem(SESSION_KEY, currentUser.id);
        subscribeCloudState();
        showApp();
      } catch (error) {
        console.error(error);
        el.loginError.hidden = false;
        el.loginStatus.textContent = "NÃ£o foi possÃ­vel carregar os dados online.";
      }
    });
    return;
  }

  window.location.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
}

function initializeFirebaseServices() {
  if (!window.firebase?.initializeApp) return false;

  try {
    firebaseApp = window.firebase.apps?.length ? window.firebase.app() : window.firebase.initializeApp(firebaseConfig);
    firebaseAuth = window.firebase.auth();
    firebaseAuth.setPersistence(window.firebase.auth.Auth.Persistence.SESSION);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

function loadState() {
  return {
    statuses: defaultStatuses.map((status) => ({ ...status })),
    users: defaultUsers.map((user) => ({ ...user })),
    clients: [],
    regularizationClients: [],
    guidanceItems: [],
    guidanceQuestions: [],
    internalTasks: [],
    meetings: [],
    marketingItems: [],
    activities: [],
    goals: normalizeGoalSettings(),
    companyBills: [],
    companyBillCategories: DEFAULT_BILL_CATEGORIES.map((category) => ({ ...category })),
    regularizationFieldDefinitions: normalizeRegularizationFieldDefinitions(),
    regularizationStatusDefinitions: [],
  };
}

function readStoredState() {
  return null;
}

function migrateState(savedState = {}, persist = false) {
  const migrated = {
    statuses: Array.isArray(savedState.statuses) && savedState.statuses.length ? savedState.statuses : defaultStatuses,
    users: Array.isArray(savedState.users) ? savedState.users : [],
    clients: Array.isArray(savedState.clients) ? savedState.clients : [],
    regularizationClients: Array.isArray(savedState.regularizationClients)
      ? savedState.regularizationClients.map(normalizeRegularizationClient)
      : [],
    guidanceItems: Array.isArray(savedState.guidanceItems) ? savedState.guidanceItems.map(normalizeGuidanceItem) : [],
    guidanceQuestions: Array.isArray(savedState.guidanceQuestions) ? savedState.guidanceQuestions.map(normalizeGuidanceQuestion) : [],
    internalTasks: Array.isArray(savedState.internalTasks) ? savedState.internalTasks.map(normalizeInternalTask) : [],
    meetings: Array.isArray(savedState.meetings) ? savedState.meetings.map(normalizeMeeting) : [],
    marketingItems: Array.isArray(savedState.marketingItems) ? savedState.marketingItems.map(normalizeMarketingItem) : [],
    activities: Array.isArray(savedState.activities) ? savedState.activities.map(normalizeActivity) : [],
    goals: normalizeGoalSettings(savedState.goals),
    companyBills: Array.isArray(savedState.companyBills) ? savedState.companyBills.map(normalizeCompanyBill) : [],
    regularizationFieldDefinitions: normalizeRegularizationFieldDefinitions(savedState.regularizationFieldDefinitions),
    regularizationStatusDefinitions: normalizeRegularizationStatusDefinitions(savedState.regularizationStatusDefinitions),
  };
  migrated.companyBillCategories = normalizeBillCategories(savedState.companyBillCategories, migrated.companyBills);
  migrateLegacyRegularizationStatuses(migrated);
  migrated.statuses = migrated.statuses.map((status) => ({
    ...status,
    name: localizeLabel(status.name),
  }));

  const userCleanup = normalizeUsersForMigration(migrated.users);
  migrated.users = userCleanup.users;
  const nextActionNoteUserId = migrated.users.find((user) => normalize(user.name) === "mayssa")?.id
    || migrated.users.find((user) => user.id === "user-mayssa")?.id
    || migrated.users[0]?.id
    || "";

  migrated.clients = migrated.clients.map((client) => migrateClientNextActionToNote({
    id: id(),
    canonicalClientId: "",
    contractId: "",
    linkedRegularizationId: "",
    clientName: "",
    fullName: "",
    documentType: documentTypeForClient(client),
    cpf: "",
    phone: "",
    whatsappDdd: "",
    infoOwner: "",
    internalOwner: migrated.users[0]?.id || "",
    folderPath: "",
    nextAction: "",
    statusIds: [],
    workTitle: "",
    workResponsible: "",
    workResponsiblePhone: "",
    destination: "",
    workType: "",
    concrete: "",
    state: "",
    contractClosedDate: "",
    startDate: "",
    endDate: "",
    area: "",
    monthly: [],
    tasks: [],
    deadlines: [],
    notes: [],
    history: [],
    documents: [],
    workersNotes: "",
    workerMessages: [],
    feeValue: "",
    inssOriginalValue: "",
    inssReducedValue: "",
    paymentMethod: "",
    installments: "",
    financeStatus: "Em andamento",
    financePaidInstallments: 0,
    clientOrigin: "",
    hasReferralCommission: "",
    referralCommission: "",
    referrer: "",
    commissionPaid: "",
    financeNotes: "",
    financeMessages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...client,
    feeValue: formatCurrencyValue(client.feeValue || ""),
    inssOriginalValue: formatCurrencyValue(client.inssOriginalValue || ""),
    inssReducedValue: formatCurrencyValue(client.inssReducedValue || ""),
    paymentMethod: normalizeFinancePaymentMethod(client.paymentMethod),
    installments: normalizeInstallmentsValue(client.installments),
    financeStatus: isCreditCardPaymentMethod(client.paymentMethod) ? "Pago" : normalizeFinanceStatus(client.financeStatus),
    financePaidInstallments: isCreditCardPaymentMethod(client.paymentMethod)
      ? financeInstallmentCount(normalizeInstallmentsValue(client.installments))
      : normalizeFinancePaidInstallments(client.financePaidInstallments, client.installments, client.financeStatus),
    clientOrigin: normalizeClientOrigin(client),
    hasReferralCommission: normalizeReferralCommissionChoice(client),
    referralCommission: formatCurrencyValue(client.referralCommission || ""),
    commissionPaid: normalizeSelectValue(client.commissionPaid, ["Sim", "Não"]),
    monthly: Array.isArray(client.monthly) ? client.monthly.map(normalizeMonthRow) : [],
    tasks: Array.isArray(client.tasks) ? client.tasks.map((task) => normalizeClientTask(task, client, migrated.users[0]?.id || "")) : [],
    deadlines: Array.isArray(client.deadlines)
      ? client.deadlines.map((deadline) => normalizeClientDeadline(deadline, client, migrated.users[0]?.id || ""))
      : [],
    notes: Array.isArray(client.notes)
      ? client.notes.map((note) => normalizeClientNote(note, client, migrated.users[0]?.id || ""))
      : [],
    history: Array.isArray(client.history) ? client.history.map(normalizeHistoryEntry) : [],
    documents: Array.isArray(client.documents) ? client.documents.map((doc) => ({ ...doc, name: localizeLabel(doc.name), status: localizeLabel(doc.status) })) : [],
    workerMessages: normalizeWorkerMessages(client, migrated.users[0]?.id || ""),
    financeMessages: normalizeFinanceMessages(client, migrated.users[0]?.id || ""),
    statusIds: Array.isArray(client.statusIds) ? client.statusIds : [],
  }, nextActionNoteUserId));

  migrated.clients = migrated.clients.flatMap((client) => splitClientWorksIntoCards(client, migrated.users[0]?.id || ""));
  migrateRegularizationLinks(migrated);

  remapUserReferences(migrated, userCleanup.idMap);

  return migrated;
}

function migrateLegacyRegularizationStatuses(migrated) {
  const definitions = normalizeRegularizationStatusDefinitions(migrated.regularizationStatusDefinitions);
  const byName = new Map(definitions.map((definition) => [normalize(definition.name), definition]));

  (migrated.regularizationClients || []).forEach((process) => {
    const legacyName = String(process.legacyStatusName || process.status || "").trim();
    if (!legacyName || normalize(legacyName) === "em analise") {
      process.statusIds = Array.isArray(process.statusIds) ? process.statusIds : [];
      process.status = "";
      return;
    }

    let definition = byName.get(normalize(legacyName));
    if (!definition) {
      const baseId = `reg-status-${regularizationStatusSlug(legacyName)}`;
      let statusId = baseId;
      let suffix = 2;
      while (definitions.some((item) => item.id === statusId)) {
        statusId = `${baseId}-${suffix}`;
        suffix += 1;
      }
      definition = normalizeRegularizationStatusDefinition({
        id: statusId,
        name: legacyName,
        color: REGULARIZATION_STATUS_COLORS[definitions.length % REGULARIZATION_STATUS_COLORS.length],
        order: (definitions.length + 1) * 10,
      }, definitions.length);
      definitions.push(definition);
      byName.set(normalize(legacyName), definition);
    }
    process.statusIds = [...new Set([...(process.statusIds || []), definition.id])];
    process.status = "";
  });

  migrated.regularizationStatusDefinitions = normalizeRegularizationStatusDefinitions(definitions);
}

function migrateRegularizationLinks(migrated) {
  const inssByRegularization = new Map();
  (migrated.clients || []).forEach((client) => {
    if (client.linkedRegularizationId) inssByRegularization.set(client.linkedRegularizationId, client);
  });

  (migrated.regularizationClients || []).forEach((process) => {
    const linkedClient = (process.linkedInssClientId
      ? migrated.clients.find((client) => client.id === process.linkedInssClientId)
      : null) || inssByRegularization.get(process.id);
    if (!linkedClient) return;
    process.linkedInssClientId = linkedClient.id;
    process.canonicalClientId = process.canonicalClientId || linkedClient.canonicalClientId || `regularization-client-${process.id}`;
    process.contractId = process.contractId || linkedClient.contractId || `regularization-contract-${process.id}`;
    linkedClient.linkedRegularizationId = process.id;
    linkedClient.canonicalClientId = process.canonicalClientId;
    linkedClient.contractId = process.contractId;
  });
}

function localizeLabel(value) {
  return labelReplacements[value] || value;
}

function normalizeHistoryEntry(entry) {
  return {
    id: entry.id || id(),
    title: entry.title || "Registro do histórico",
    details: Array.isArray(entry.details) ? entry.details : [entry.text || entry.detail || ""].filter(Boolean),
    userId: entry.userId || "",
    type: entry.type || "manual",
    createdAt: entry.createdAt || new Date().toISOString(),
    updatedAt: entry.updatedAt || null,
    ...(entry.monthlyEvidence?.activityId ? { monthlyEvidence: cloneData(entry.monthlyEvidence) } : {}),
  };
}

function normalizeActivity(activity = {}) {
  return {
    id: activity.id || id(),
    type: activity.type || "client",
    title: activity.title || "Atualização registrada",
    detail: activity.detail || "",
    ...(Number.isSafeInteger(activity.changeCount) && activity.changeCount > 1 ? { changeCount: activity.changeCount } : {}),
    actorId: activity.actorId || "",
    ownerId: activity.ownerId || "",
    clientId: activity.clientId || "",
    clientSource: activity.clientSource || activity.sourceType || "inss",
    clientName: activity.clientName || "",
    internalTaskId: activity.internalTaskId || "",
    taskId: activity.taskId || "",
    deadlineId: activity.deadlineId || "",
    companyBillId: activity.companyBillId || "",
    marketingItemId: activity.marketingItemId || "",
    dueDate: activity.dueDate || "",
    taskPriority: activity.taskPriority || "",
    taskStatus: activity.taskStatus || "",
    importanceReason: activity.importanceReason || "",
    visibility: activity.visibility === "admin" ? "admin" : "team",
    readBy: Array.isArray(activity.readBy) ? activity.readBy : [],
    createdAt: activity.createdAt || new Date().toISOString(),
  };
}

function normalizeTaskAnnotations(task = {}, taskId = "") {
  const annotations = Array.isArray(task.annotations)
    ? task.annotations
    : Array.isArray(task.anotacoes)
      ? task.anotacoes
      : [];
  const normalized = annotations.map((annotation, index) => ({
    id: annotation?.id || `${taskId || "task"}-annotation-${index}`,
    text: annotation?.text || annotation?.texto || "",
    authorId: annotation?.authorId || annotation?.autorId || annotation?.autor || task.createdBy || task.ownerId || "",
    createdAt: annotation?.createdAt || annotation?.dataHora || task.updatedAt || task.createdAt || new Date().toISOString(),
  })).filter((annotation) => annotation.text);
  if (!normalized.length && task.followUpNotes) {
    normalized.push({
      id: `${taskId || "task"}-legacy-follow-up`,
      text: task.followUpNotes,
      authorId: task.createdBy || task.ownerId || "",
      createdAt: task.updatedAt || task.createdAt || new Date().toISOString(),
    });
  }
  return normalized;
}

function normalizeTaskHistory(task = {}, taskId = "") {
  const history = Array.isArray(task.history)
    ? task.history
    : Array.isArray(task.historico)
      ? task.historico
      : [];
  return history.map((entry, index) => typeof entry === "string"
    ? { id: `${taskId || "task"}-history-${index}`, text: entry, actorId: "", createdAt: "" }
    : {
        id: entry?.id || `${taskId || "task"}-history-${index}`,
        text: entry?.text || entry?.texto || "",
        actorId: entry?.actorId || entry?.autorId || "",
        createdAt: entry?.createdAt || entry?.dataHora || "",
      }).filter((entry) => entry.text);
}

function normalizeInternalTask(task) {
  const taskId = task.id || id();
  return {
    id: taskId,
    title: task.title || "",
    description: task.description || task.text || task.notes || "",
    followUpNotes: task.followUpNotes || "",
    ownerId: task.ownerId || "",
    dueDate: taskDueDateWithFallback(task),
    status: normalizeTaskStatus(task.status),
    priority: normalizeTaskPriority(task.priority),
    visibility: task.visibility === "admin" ? "admin" : "team",
    marketingItemId: task.marketingItemId || "",
    recorrencia: TASK_RECURRENCE.normalize(task.recorrencia),
    proximaGerada: Boolean(task.proximaGerada),
    recurrenceParentId: task.recurrenceParentId || "",
    createdBy: task.createdBy || "",
    createdAt: task.createdAt || new Date().toISOString(),
    updatedAt: task.updatedAt || null,
    completedAt: task.completedAt || null,
    annotations: normalizeTaskAnnotations(task, taskId),
    history: normalizeTaskHistory(task, taskId),
  };
}

function normalizeMeeting(meeting) {
  return {
    id: meeting.id || id(),
    title: meeting.title || meeting.name || "",
    description: meeting.description || meeting.notes || "",
    clientId: meeting.clientId || "",
    clientSource: meeting.clientSource || "inss",
    participants: meeting.participants || "",
    location: meeting.location || "",
    ownerId: meeting.ownerId || "",
    date: meeting.date || meeting.meetingDate || "",
    time: meeting.time || "",
    endTime: meeting.endTime || "",
    format: meeting.format || "Videochamada",
    reminderMinutes: String(meeting.reminderMinutes || ""),
    createdBy: meeting.createdBy || "",
    createdAt: meeting.createdAt || new Date().toISOString(),
    updatedAt: meeting.updatedAt || null,
  };
}

function normalizeCompanyBill(bill = {}) {
  const dueDate = bill.dueDate || "";
  const dueYear = dueDate.slice(0, 4);
  const dueMonth = dueDate.slice(5, 7);
  const year = String(bill.year || dueYear || BILL_FIRST_YEAR);
  const month = String(bill.month || dueMonth || "01").padStart(2, "0");
  const billId = bill.id || id();
  const legacyCategoryName = normalizeBillCategoryName(bill.category || bill.categoria || "");
  const legacyCategoryKey = normalize(legacyCategoryName);
  const isCartao = bill.isCartao === true
    || bill.isCreditCard === true
    || ["cartao de credito", "fatura de cartao", "fatura do cartao"].includes(legacyCategoryKey);
  const categoriaId = isCartao
    ? null
    : String(bill.categoriaId || bill.categoryId || billCategoryIdForName(legacyCategoryName || "Outros"));
  const sourceItems = Array.isArray(bill.itensFatura)
    ? bill.itensFatura
    : Array.isArray(bill.invoiceItems) ? bill.invoiceItems : [];
  return {
    id: billId,
    year,
    month: month >= "01" && month <= "12" ? month : "01",
    description: bill.description || bill.title || bill.name || "",
    category: isCartao ? null : legacyCategoryName,
    categoriaId,
    isCartao,
    itensFatura: sourceItems.map((item) => normalizeBillInvoiceItem(item, billId)),
    amount: formatFlexibleCurrencyValue(bill.amount || bill.value || ""),
    dueDate,
    status: normalizeSelectValue(bill.status, BILL_STATUS_OPTIONS) || "A pagar",
    paidAt: bill.paidAt || "",
    recurring: bill.recurring === true || bill.recurring === "Sim",
    notes: bill.notes || bill.observation || "",
    createdAt: bill.createdAt || new Date().toISOString(),
    updatedAt: bill.updatedAt || bill.createdAt || new Date().toISOString(),
  };
}

function normalizeBillInvoiceItem(item = {}, billId = "") {
  const legacyCategoryName = normalizeBillCategoryName(item.categoria || item.category || "");
  return {
    id: item.id || id(),
    contaId: billId || item.contaId || item.billId || "",
    data: item.data || item.date || "",
    descricao: String(item.descricao || item.description || "").trim(),
    valor: formatFlexibleCurrencyValue(item.valor || item.amount || item.value || ""),
    categoriaId: item.categoriaId || item.categoryId || (legacyCategoryName ? billCategoryIdForName(legacyCategoryName) : null),
  };
}

function normalizeBillCategoryName(value) {
  const category = localizeLabel(String(value || "").trim());
  return category;
}

function billCategoryIdForName(value) {
  const name = normalizeBillCategoryName(value) || "Outros";
  const matchingDefault = DEFAULT_BILL_CATEGORIES.find((category) => normalize(category.nome) === normalize(name));
  if (matchingDefault) return matchingDefault.id;
  const slug = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "outros";
  return `bill-category-${slug}`;
}

function normalizeBillCategoryColor(value, fallback = BILL_CATEGORY_THEME_COLORS[0]) {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color.toUpperCase() : fallback;
}

function normalizeBillCategoryRecord(value, index = 0) {
  const rawName = typeof value === "string" ? value : value?.nome || value?.name || "";
  const nome = normalizeBillCategoryName(rawName);
  if (!nome || ["cartao de credito", "fatura de cartao", "fatura do cartao"].includes(normalize(nome))) return null;
  const defaultCategory = DEFAULT_BILL_CATEGORIES.find((category) => normalize(category.nome) === normalize(nome));
  const idValue = typeof value === "object" && value ? value.id || value.categoriaId : "";
  const colorValue = typeof value === "object" && value ? value.cor || value.color : "";
  return {
    id: String(idValue || defaultCategory?.id || billCategoryIdForName(nome)),
    nome,
    cor: normalizeBillCategoryColor(colorValue, defaultCategory?.cor || BILL_CATEGORY_THEME_COLORS[index % BILL_CATEGORY_THEME_COLORS.length]),
  };
}

function normalizeBillCategories(categories = [], bills = []) {
  const categorySource = Array.isArray(categories) ? categories : [];
  const hasStructuredCategories = categorySource.some((category) => category && typeof category === "object");
  const source = hasStructuredCategories
    ? [...categorySource]
    : DEFAULT_BILL_CATEGORIES.map((category) => ({ ...category }));

  (Array.isArray(bills) ? bills : []).forEach((bill) => {
    if (bill.isCartao) return;
    const categoriaId = String(bill.categoriaId || bill.categoryId || "");
    const legacyName = normalizeBillCategoryName(bill.category || bill.categoria || "");
    if (!categoriaId && !legacyName) return;
    const existing = source.some((category) => {
      const record = normalizeBillCategoryRecord(category);
      return record && (record.id === categoriaId || (legacyName && normalize(record.nome) === normalize(legacyName)));
    });
    if (existing) return;
    const defaultCategory = DEFAULT_BILL_CATEGORIES.find((category) => category.id === categoriaId);
    source.push({
      id: categoriaId || billCategoryIdForName(legacyName),
      nome: legacyName || defaultCategory?.nome || "Outros",
      cor: defaultCategory?.cor || BILL_CATEGORY_THEME_COLORS[source.length % BILL_CATEGORY_THEME_COLORS.length],
    });
  });

  const seenIds = new Set();
  const seenNames = new Set();
  return source
    .map(normalizeBillCategoryRecord)
    .filter((category) => {
      if (!category) return false;
      const nameKey = normalize(category.nome);
      if (seenIds.has(category.id) || seenNames.has(nameKey)) return false;
      seenIds.add(category.id);
      seenNames.add(nameKey);
      return true;
    });
}

function billCategories() {
  state.companyBillCategories = normalizeBillCategories(state.companyBillCategories, state.companyBills);
  return state.companyBillCategories;
}

function billCategoryById(categoryId) {
  return billCategories().find((category) => category.id === categoryId) || null;
}

function billCategoryName(categoryId, fallback = "Sem categoria") {
  return billCategoryById(categoryId)?.nome || fallback;
}

function billCategoryColor(categoryId, fallback = "#CFCFCF") {
  return billCategoryById(categoryId)?.cor || fallback;
}

function defaultBillCategoryId() {
  return billCategories().find((category) => normalize(category.nome) === "outros")?.id
    || billCategories()[0]?.id
    || null;
}

function normalizeGoalSettings(goals = {}) {
  return {
    floor: formatFlexibleCurrencyValue(goals.floor || DEFAULT_GOAL_SETTINGS.floor),
    target: formatFlexibleCurrencyValue(goals.target || DEFAULT_GOAL_SETTINGS.target),
    stretch: formatFlexibleCurrencyValue(goals.stretch || DEFAULT_GOAL_SETTINGS.stretch),
  };
}

function normalizeMarketingChannels(item = {}) {
  const source = Array.isArray(item.channels) ? item.channels : [item.channel];
  return [...new Set(source.map((channel) => normalizeSelectValue(channel, MARKETING_CHANNELS)).filter(Boolean))];
}

function marketingChannelLabel(item = {}) {
  return normalizeMarketingChannels(item).join(", ");
}

function normalizeMarketingItem(item = {}) {
  const kind = item.kind === "idea" ? "idea" : "content";
  const now = new Date().toISOString();
  const channels = normalizeMarketingChannels(item);
  const status = kind === "idea"
    ? "Ideia"
    : normalizeSelectValue(item.status, MARKETING_CONTENT_STATUSES) || "Planejado";
  return {
    id: item.id || id(),
    kind,
    title: String(item.title || ""),
    description: String(item.description || ""),
    pillar: String(item.pillar || ""),
    format: normalizeSelectValue(item.format, MARKETING_FORMATS),
    channel: channels[0] || "",
    channels,
    objective: normalizeSelectValue(item.objective, MARKETING_OBJECTIVES),
    clientId: String(item.clientId || ""),
    clientSource: item.clientSource === "regularization" ? "regularization" : "inss",
    ownerId: String(item.ownerId || ""),
    status,
    priority: normalizeTaskPriority(item.priority),
    productionDate: String(item.productionDate || ""),
    publishDate: String(item.publishDate || ""),
    publishTime: String(item.publishTime || ""),
    scriptMode: "free",
    hook: String(item.hook || ""),
    problem: String(item.problem || ""),
    explanation: String(item.explanation || ""),
    conclusion: String(item.conclusion || ""),
    freeScript: String(item.freeScript || ""),
    caption: String(item.caption || ""),
    assetLink: String(item.assetLink || ""),
    taskId: String(item.taskId || ""),
    history: Array.isArray(item.history) ? item.history.map(normalizeHistoryEntry) : [],
    createdBy: String(item.createdBy || ""),
    createdAt: item.createdAt || now,
    updatedBy: String(item.updatedBy || item.createdBy || ""),
    updatedAt: item.updatedAt || item.createdAt || now,
  };
}

function normalizeRegularizationFieldDefinition(definition = {}, index = 0) {
  const type = REGULARIZATION_FIELD_TYPES.some(([value]) => value === definition.type)
    ? definition.type
    : "text";
  return {
    id: definition.id || id(),
    label: String(definition.label || "Campo sem nome").trim(),
    type,
    options: Array.isArray(definition.options)
      ? definition.options.map((option) => String(option).trim()).filter(Boolean)
      : String(definition.options || "").split("\n").map((option) => option.trim()).filter(Boolean),
    order: Number.isFinite(Number(definition.order)) ? Number(definition.order) : (index + 1) * 10,
    active: definition.active !== false,
    createdAt: definition.createdAt || "",
    updatedAt: definition.updatedAt || definition.createdAt || "",
  };
}

function normalizeRegularizationFieldDefinitions(definitions) {
  const source = Array.isArray(definitions) && definitions.length
    ? definitions
    : DEFAULT_REGULARIZATION_FIELD_DEFINITIONS;
  return source
    .map(normalizeRegularizationFieldDefinition)
    .sort((a, b) => a.order - b.order || a.label.localeCompare(b.label, "pt-BR"));
}

function regularizationStatusSlug(value = "") {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72) || "status";
}

function normalizeRegularizationStatusDefinition(definition = {}, index = 0) {
  return {
    id: definition.id || `reg-status-${regularizationStatusSlug(definition.name)}-${index + 1}`,
    name: String(definition.name || "Status sem nome").trim(),
    color: /^#[0-9a-f]{6}$/i.test(definition.color || "")
      ? definition.color
      : REGULARIZATION_STATUS_COLORS[index % REGULARIZATION_STATUS_COLORS.length],
    order: Number.isFinite(Number(definition.order)) ? Number(definition.order) : (index + 1) * 10,
    active: definition.active !== false,
    createdAt: definition.createdAt || "",
    updatedAt: definition.updatedAt || definition.createdAt || "",
  };
}

function normalizeRegularizationStatusDefinitions(definitions = []) {
  return (Array.isArray(definitions) ? definitions : [])
    .map(normalizeRegularizationStatusDefinition)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "pt-BR"));
}

function normalizeRegularizationChecklistStep(step = {}, index = 0) {
  const stateValue = REGULARIZATION_CHECKLIST_STATES.includes(step.state)
    ? step.state
    : "Não iniciada";
  return {
    id: step.id || id(),
    title: step.title || "",
    ownerId: step.ownerId || "",
    dueDate: step.dueDate || "",
    state: stateValue,
    notes: step.notes || "",
    order: Number.isFinite(Number(step.order)) ? Number(step.order) : (index + 1) * 10,
    createdBy: step.createdBy || "",
    createdAt: step.createdAt || new Date().toISOString(),
    updatedAt: step.updatedAt || step.createdAt || new Date().toISOString(),
  };
}

function normalizeRegularizationDeadline(deadline = {}) {
  return {
    id: deadline.id || id(),
    title: deadline.title || "",
    type: deadline.type || "Interno",
    ownerId: deadline.ownerId || "",
    date: deadline.date || "",
    status: deadline.status || "Pendente",
    notes: deadline.notes || "",
    createdBy: deadline.createdBy || "",
    createdAt: deadline.createdAt || new Date().toISOString(),
    updatedAt: deadline.updatedAt || deadline.createdAt || new Date().toISOString(),
  };
}

function normalizeRegularizationClient(process = {}) {
  const processId = process.id || id();
  const documentType = process.documentType === "cnpj" || onlyDigits(process.cpf || "").length > 11 ? "cnpj" : "cpf";
  const legacyState = process.state || regularizationStateLabel(process);
  const legacyPropertyTypes = Array.isArray(process.propertyTypes)
    ? process.propertyTypes
    : destinationList(process.propertyType || process.destination || "");
  const customFields = {
    ...(process.customFields && typeof process.customFields === "object" ? process.customFields : {}),
  };
  if (customFields["reg-field-address"] === undefined) customFields["reg-field-address"] = process.address || "";
  if (customFields["reg-field-city"] === undefined) customFields["reg-field-city"] = process.city || "";
  if (customFields["reg-field-phone"] === undefined) customFields["reg-field-phone"] = process.phone || "";
  if (customFields["reg-field-next-action"] === undefined) customFields["reg-field-next-action"] = process.nextAction || "";
  if (customFields["reg-field-notes"] === undefined) customFields["reg-field-notes"] = process.notes || "";

  return {
    id: processId,
    canonicalClientId: process.canonicalClientId || `regularization-client-${processId}`,
    contractId: process.contractId || `regularization-contract-${processId}`,
    linkedInssClientId: process.linkedInssClientId || "",
    clientName: process.clientName || process.name || "",
    documentType,
    cpf: formatDocumentNumber(process.cpf || process.document || "", documentType),
    propertyTypes: legacyPropertyTypes.filter((value) => destinationValues().includes(value)),
    propertyType: legacyPropertyTypes.filter((value) => destinationValues().includes(value)).join(" + "),
    clientOrigin: process.clientOrigin || process.origin || "",
    state: normalizeSelectValue(String(legacyState || "").toUpperCase(), brazilianStates()) || "",
    cityState: process.cityState || legacyState || "",
    address: process.address || "",
    registryNumber: process.registryNumber || process.registration || "",
    statusIds: Array.isArray(process.statusIds) ? [...new Set(process.statusIds.filter(Boolean))] : [],
    legacyStatusName: process.legacyStatusName || process.status || "",
    status: process.status || "",
    contractClosedDate: process.contractClosedDate || "",
    feeValue: formatFlexibleCurrencyValue(process.feeValue || ""),
    nextAction: process.nextAction || "",
    notes: process.notes || "",
    customFields,
    checklist: Array.isArray(process.checklist)
      ? process.checklist.map(normalizeRegularizationChecklistStep)
      : [],
    tasks: Array.isArray(process.tasks) ? process.tasks.map((task) => normalizeClientTask(task, process, currentUser?.id || "")) : [],
    deadlines: Array.isArray(process.deadlines) ? process.deadlines.map(normalizeRegularizationDeadline) : [],
    paymentMethod: process.paymentMethod || "",
    installments: normalizeInstallmentsValue(process.installments),
    financeStatus: normalizeFinanceStatus(process.financeStatus),
    financeNotes: process.financeNotes || "",
    history: Array.isArray(process.history) ? process.history.map(normalizeHistoryEntry) : [],
    createdAt: process.createdAt || new Date().toISOString(),
    updatedAt: process.updatedAt || process.createdAt || new Date().toISOString(),
  };
}

function normalizeGuidanceItem(item = {}) {
  return {
    id: item.id || id(),
    title: item.title || "",
    stage: item.stage || "",
    status: normalizeGuidanceStatus(item.status),
    situation: item.situation || "",
    conduct: item.conduct || "",
    whenCallMayssa: item.whenCallMayssa || "",
    notUseWhen: item.notUseWhen || "",
    examples: item.examples || item.questionExamples || "",
    keywords: item.keywords || "",
    important: item.important === true || item.important === "Sim",
    usageCount: Number(item.usageCount || 0),
    mismatchCount: Number(item.mismatchCount || 0),
    archivedAt: item.archivedAt || "",
    versions: Array.isArray(item.versions) ? item.versions.map(normalizeGuidanceVersion) : [],
    createdBy: item.createdBy || "",
    createdAt: item.createdAt || new Date().toISOString(),
    updatedBy: item.updatedBy || item.createdBy || "",
    updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
  };
}

function normalizeGuidanceVersion(version = {}) {
  return {
    title: version.title || "",
    stage: version.stage || "",
    status: normalizeGuidanceStatus(version.status),
    situation: version.situation || "",
    conduct: version.conduct || "",
    whenCallMayssa: version.whenCallMayssa || "",
    notUseWhen: version.notUseWhen || "",
    examples: version.examples || "",
    keywords: version.keywords || "",
    important: Boolean(version.important),
    savedAt: version.savedAt || version.updatedAt || new Date().toISOString(),
    savedBy: version.savedBy || "",
  };
}

function normalizeGuidanceStatus(status) {
  const selected = normalizeSelectValue(status, guidanceStatusValues());
  return selected || "Publicada";
}

function normalizeGuidanceQuestion(question = {}) {
  return {
    id: question.id || id(),
    question: question.question || "",
    stage: question.stage || "",
    clientName: question.clientName || "",
    askedBy: question.askedBy || "",
    status: question.status || "Pendente",
    guidanceId: question.guidanceId || "",
    rejectedGuidanceId: question.rejectedGuidanceId || "",
    rejectionCount: Number(question.rejectionCount || 0),
    createdAt: question.createdAt || new Date().toISOString(),
    updatedAt: question.updatedAt || question.createdAt || new Date().toISOString(),
  };
}

function normalizeFinanceMessages(client = {}, fallbackUserId = "") {
  const messages = Array.isArray(client.financeMessages) ? client.financeMessages : [];
  const normalized = messages.map((message) => ({
    id: message.id || id(),
    text: message.text || "",
    userId: message.userId || client.internalOwner || fallbackUserId,
    createdAt: message.createdAt || client.createdAt || new Date().toISOString(),
    updatedAt: message.updatedAt || null,
  }));

  const legacyText = String(client.financeNotes || "").trim();
  if (legacyText && !normalized.some((message) => message.text === legacyText)) {
    normalized.push({
      id: id(),
      text: legacyText,
      userId: client.internalOwner || fallbackUserId,
      createdAt: client.createdAt || new Date().toISOString(),
      updatedAt: null,
    });
  }

  return normalized;
}

function normalizeClientNote(note = {}, client = {}, fallbackUserId = "") {
  return {
    id: note.id || id(),
    text: note.text || "",
    userId: note.userId || client.internalOwner || fallbackUserId,
    ...(["mayssa", "teresa"].includes(note.author) ? { author: note.author } : {}),
    pinned: Boolean(note.pinned),
    pinnedAt: note.pinnedAt || null,
    createdAt: note.createdAt || client.createdAt || new Date().toISOString(),
    updatedAt: note.updatedAt || null,
  };
}

function migrateClientNextActionToNote(client = {}, userId = "") {
  const nextAction = String(client.nextAction || "").trim();
  if (!nextAction) return client;

  const noteId = `next-action-migration-${client.id}`;
  const notes = Array.isArray(client.notes) ? [...client.notes] : [];
  if (!notes.some((note) => note.id === noteId)) {
    notes.unshift({
      id: noteId,
      text: nextAction,
      userId,
      pinned: false,
      pinnedAt: null,
      createdAt: client.updatedAt || client.createdAt || new Date().toISOString(),
      updatedAt: null,
    });
  }
  return { ...client, nextAction: "", notes };
}

function normalizeClientTask(task, client = {}, fallbackUserId = "") {
  const taskId = task.id || id();
  return {
    id: taskId,
    title: task.title || "",
    description: task.description || task.text || task.notes || "",
    followUpNotes: task.followUpNotes || "",
    ownerId: task.ownerId || client.internalOwner || fallbackUserId,
    dueDate: taskDueDateWithFallback(task, client.createdAt),
    ...(task.startDate ? { startDate: task.startDate } : {}),
    ...(task.monthlyRoutine ? { monthlyRoutine: task.monthlyRoutine } : {}),
    status: normalizeTaskStatus(task.status),
    priority: normalizeTaskPriority(task.priority),
    visibility: task.visibility === "admin" ? "admin" : "team",
    recorrencia: TASK_RECURRENCE.normalize(task.recorrencia),
    proximaGerada: Boolean(task.proximaGerada),
    recurrenceParentId: task.recurrenceParentId || "",
    createdBy: task.createdBy || client.internalOwner || task.ownerId || fallbackUserId,
    createdAt: task.createdAt || client.createdAt || new Date().toISOString(),
    updatedAt: task.updatedAt || null,
    completedAt: task.completedAt || null,
    annotations: normalizeTaskAnnotations(task, taskId),
    history: normalizeTaskHistory(task, taskId),
  };
}

function normalizeClientDeadline(deadline = {}, client = {}, fallbackUserId = "") {
  return {
    ...deadline,
    id: deadline.id || id(),
    title: deadline.title || "",
    description: deadline.description || deadline.notes || "",
    type: deadline.type || "Interno",
    ownerId: deadline.ownerId || client.internalOwner || fallbackUserId,
    date: deadline.date || "",
    status: deadline.status || "Pendente",
    reminderDays: deadline.reminderDays ?? "",
    createdBy: deadline.createdBy || client.internalOwner || fallbackUserId,
    createdAt: deadline.createdAt || client.createdAt || new Date().toISOString(),
    updatedAt: deadline.updatedAt || null,
    completedAt: deadline.completedAt || null,
  };
}

function normalizeWorkerMessages(client = {}, fallbackUserId = "") {
  if (Array.isArray(client.workerMessages) && client.workerMessages.length) {
    return client.workerMessages.map((message) => ({
      id: message.id || id(),
      text: message.text || "",
      userId: message.userId || client.internalOwner || fallbackUserId,
      createdAt: message.createdAt || client.createdAt || new Date().toISOString(),
      updatedAt: message.updatedAt || null,
    }));
  }

  const legacyText = String(client.workersNotes || "").trim();
  if (!legacyText) return [];

  return [
    {
      id: id(),
      text: legacyText,
      userId: client.internalOwner || fallbackUserId,
      createdAt: client.createdAt || new Date().toISOString(),
      updatedAt: null,
    },
  ];
}

function normalizeClientWorks(client = {}, fallbackUserId = "") {
  const rawWorks = Array.isArray(client.works) && client.works.length ? client.works : [createWorkFromClient(client, client.workTitle || "Obra principal")];
  return rawWorks.map((work, index) => ({
    id: work.id || id(),
    title: work.title || work.workTitle || (index === 0 ? "Obra principal" : `Obra ${index + 1}`),
    workTitle: work.workTitle || work.title || (index === 0 ? "Obra principal" : `Obra ${index + 1}`),
    cno: formatCnoNumber(work.cno || ""),
    workResponsible: work.workResponsible || "",
    workResponsiblePhone: formatPhoneNumber(work.workResponsiblePhone || ""),
    destination: localizeLabel(work.destination || ""),
    workType: localizeLabel(work.workType || ""),
    concrete: localizeLabel(work.concrete || ""),
    state: work.state || "",
    contractClosedDate: work.contractClosedDate || client.contractClosedDate || "",
    startDate: work.startDate || "",
    endDate: work.endDate || "",
    area: formatFieldValue("area", work.area || ""),
    monthly: Array.isArray(work.monthly) ? work.monthly.map(normalizeMonthRow) : [],
    tasks: Array.isArray(work.tasks) ? work.tasks.map((task) => normalizeClientTask(task, client, fallbackUserId)) : [],
    deadlines: Array.isArray(work.deadlines)
      ? work.deadlines.map((deadline) => normalizeClientDeadline(deadline, client, fallbackUserId))
      : [],
    documents: Array.isArray(work.documents) ? work.documents.map((doc) => ({ ...doc, name: localizeLabel(doc.name), status: localizeLabel(doc.status) })) : [],
    workersNotes: work.workersNotes || "",
    workerMessages: Array.isArray(work.workerMessages) ? work.workerMessages : normalizeWorkerMessages(work, fallbackUserId),
  }));
}

function createWorkFromClient(client = {}, fallbackTitle = "Obra principal") {
  const work = { id: id() };
  work.title = client.workTitle || fallbackTitle || "Obra principal";
  workFields.forEach((field) => {
    const emptyValue = ["monthly", "tasks", "deadlines", "documents", "workerMessages"].includes(field) ? [] : "";
    work[field] = cloneData(client[field] ?? emptyValue);
  });
  work.workTitle = work.workTitle || work.title;
  return work;
}

function splitClientWorksIntoCards(client = {}, fallbackUserId = "") {
  const works = normalizeClientWorks(client, fallbackUserId);
  return works.map((work, index) => {
    const card = cloneData(client);
    card.id = index === 0 ? client.id : work.id || id();
    delete card.works;
    delete card.activeWorkId;
    workFields.forEach((field) => {
      card[field] = cloneData(work[field] ?? card[field] ?? "");
    });
    card.workTitle = work.workTitle || work.title || card.workTitle || (index === 0 ? "Obra principal" : `Obra ${index + 1}`);
    card.area = formatFieldValue("area", card.area || "");
    normalizeClientSelectValues(card);
    return card;
  });
}

function normalizeUsersForMigration(users) {
  const idMap = {};
  const disabledIds = new Set();
  (users || []).forEach((user) => {
    if (!user?.id) return;
    idMap[user.id] = targetUserIdForMigration(user);
    if (user.enabled === false && user.id === idMap[user.id]) disabledIds.add(user.id);
  });

  return {
    users: defaultUsers.map((user) => disabledIds.has(user.id) ? { ...user, enabled: false } : { ...user }),
    idMap,
  };
}

function targetUserIdForMigration(user) {
  const identity = normalize([user.name, user.email, user.role].join(" "));
  if (
    identity.includes("camilli") ||
    identity.includes("camila") ||
    identity.includes("contato") ||
    identity.includes("colaboradora") ||
    identity.includes("colaborador")
  ) {
    return fixedUserIds.contato;
  }

  if (
    identity.includes("mayssa") ||
    identity.includes("may") ||
    identity.includes("proprietaria") ||
    identity.includes("admin")
  ) {
    return fixedUserIds.mayssa;
  }

  return user.role === "admin" ? fixedUserIds.mayssa : fixedUserIds.contato;
}

function remapUserReferences(migrated, idMap) {
  if (!Object.keys(idMap).length) return;

  migrated.clients.forEach((client) => {
    client.internalOwner = idMap[client.internalOwner] || client.internalOwner;
    (client.tasks || []).forEach((task) => {
      task.ownerId = idMap[task.ownerId] || task.ownerId;
      task.createdBy = idMap[task.createdBy] || task.createdBy;
    });
    (client.deadlines || []).forEach((deadline) => {
      deadline.ownerId = idMap[deadline.ownerId] || deadline.ownerId;
    });
    (client.notes || []).forEach((note) => {
      note.userId = idMap[note.userId] || note.userId;
    });
    (client.workerMessages || []).forEach((message) => {
      message.userId = idMap[message.userId] || message.userId;
    });
    (client.financeMessages || []).forEach((message) => {
      message.userId = idMap[message.userId] || message.userId;
    });
    (client.history || []).forEach((entry) => {
      entry.userId = idMap[entry.userId] || entry.userId;
    });
  });

  (migrated.regularizationClients || []).forEach((process) => {
    (process.tasks || []).forEach((task) => {
      task.ownerId = idMap[task.ownerId] || task.ownerId;
      task.createdBy = idMap[task.createdBy] || task.createdBy;
    });
    (process.deadlines || []).forEach((deadline) => {
      deadline.ownerId = idMap[deadline.ownerId] || deadline.ownerId;
      deadline.createdBy = idMap[deadline.createdBy] || deadline.createdBy;
    });
    (process.checklist || []).forEach((step) => {
      step.ownerId = idMap[step.ownerId] || step.ownerId;
      step.createdBy = idMap[step.createdBy] || step.createdBy;
    });
    (process.history || []).forEach((entry) => {
      entry.userId = idMap[entry.userId] || entry.userId;
    });
  });

  (migrated.internalTasks || []).forEach((task) => {
    task.ownerId = idMap[task.ownerId] || task.ownerId;
    task.createdBy = idMap[task.createdBy] || task.createdBy;
  });
  (migrated.meetings || []).forEach((meeting) => {
    meeting.ownerId = idMap[meeting.ownerId] || meeting.ownerId;
    meeting.createdBy = idMap[meeting.createdBy] || meeting.createdBy;
  });
  (migrated.marketingItems || []).forEach((item) => {
    item.ownerId = idMap[item.ownerId] || item.ownerId;
    item.createdBy = idMap[item.createdBy] || item.createdBy;
    item.updatedBy = idMap[item.updatedBy] || item.updatedBy;
    (item.history || []).forEach((entry) => {
      entry.userId = idMap[entry.userId] || entry.userId;
    });
  });
  (migrated.activities || []).forEach((activity) => {
    activity.actorId = idMap[activity.actorId] || activity.actorId;
    activity.ownerId = idMap[activity.ownerId] || activity.ownerId;
    activity.readBy = (activity.readBy || []).map((userId) => idMap[userId] || userId);
  });
}

function saveState() {
  if (isApplyingCloudState) return;
  cloudChangeGeneration += 1;
  scheduleCloudSave();
}

function cloudDirtyRecordKeys(currentState) {
  if (!lastCloudStateJson) return null;

  let baseline;
  try {
    baseline = JSON.parse(lastCloudStateJson);
  } catch (error) {
    return null;
  }

  const keys = [];
  const collections = [
    "statuses",
    "clients",
    "regularizationClients",
    "guidanceItems",
    "guidanceQuestions",
    "internalTasks",
    "meetings",
    "marketingItems",
    "activities",
    "companyBills",
    "users",
  ];

  collections.forEach((stateKey) => {
    const previousById = new Map(
      (Array.isArray(baseline[stateKey]) ? baseline[stateKey] : [])
        .filter((item) => item?.id)
        .map((item) => [String(item.id), item]),
    );
    const currentById = new Map(
      (Array.isArray(currentState[stateKey]) ? currentState[stateKey] : [])
        .filter((item) => item?.id)
        .map((item) => [String(item.id), item]),
    );
    new Set([...previousById.keys(), ...currentById.keys()]).forEach((recordId) => {
      if (
        JSON.stringify(previousById.get(recordId))
        !== JSON.stringify(currentById.get(recordId))
      ) {
        keys.push(`${stateKey}:${recordId}`);
      }
    });
  });

  [
    "goals",
    "companyBillCategories",
    "regularizationFieldDefinitions",
    "regularizationStatusDefinitions",
  ].forEach((settingKey) => {
    if (JSON.stringify(baseline[settingKey]) !== JSON.stringify(currentState[settingKey])) {
      keys.push(`settings:${settingKey}`);
    }
  });
  return keys;
}

function recordActivity(type, title, detail = "", options = {}) {
  if (!currentUser) return;
  state.activities = Array.isArray(state.activities) ? state.activities : [];
  state.activities.unshift({
    id: id(),
    type,
    title,
    detail,
    ...(Number.isSafeInteger(options.changeCount) && options.changeCount > 1 ? { changeCount: options.changeCount } : {}),
    actorId: currentUser.id,
    ownerId: options.ownerId || "",
    clientId: options.clientId || "",
    clientSource: options.clientSource || "inss",
    clientName: options.clientName || "",
    internalTaskId: options.internalTaskId || "",
    taskId: options.taskId || "",
    deadlineId: options.deadlineId || "",
    companyBillId: options.companyBillId || "",
    marketingItemId: options.marketingItemId || "",
    dueDate: options.dueDate || "",
    taskPriority: options.taskPriority || "",
    taskStatus: options.taskStatus || "",
    importanceReason: options.importanceReason || "",
    visibility: options.visibility === "admin" ? "admin" : "team",
    readBy: [currentUser.id],
    createdAt: new Date().toISOString(),
  });
  state.activities = state.activities.filter(activityIsWithinRetention);
}

function scheduleCloudSave() {
  if (!window.ReduzSimCloud || (!firebaseAuth?.currentUser && !window.ReduzSimDemo?.active) || isApplyingCloudState) return;
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = window.setTimeout(() => {
    cloudSaveTimer = null;
    saveCloudStateNow().catch((error) => {
      console.error(error);
      showSyncError(error);
    });
  }, 350);
}

async function saveCloudStateNow() {
  if (!window.ReduzSimCloud || (!firebaseAuth?.currentUser && !window.ReduzSimDemo?.active) || cloudSaveInFlight) return;

  const generation = cloudChangeGeneration;
  const stateToSave = cloneData(state);
  const dirtyKeys = cloudDirtyRecordKeys(stateToSave);
  if (dirtyKeys && !dirtyKeys.length) {
    lastCloudStateJson = JSON.stringify(stateToSave);
    return;
  }
  cloudSaveInFlight = true;
  let conflicted = false;

  try {
    const payload = await window.ReduzSimCloud.save(stateToSave, dirtyKeys);
    clearSyncIssue();
    cloudSessionUser = payload.currentUser || cloudSessionUser;
    lastCloudStateJson = JSON.stringify(migrateState(payload.state, false));

    if (generation === cloudChangeGeneration) {
      isApplyingCloudState = true;
      state = migrateState(payload.state, false);
      currentUser = state.users.find((user) => user.id === cloudSessionUser?.id) || currentUser;
      isApplyingCloudState = false;
    }
  } catch (error) {
    if (error instanceof window.ReduzSimCloud.SyncConflictError) {
      conflicted = true;
      const conflictError = new Error(
        "Este registro foi atualizado em outro dispositivo. Sua edicao nao foi sobrescrita. Confira a versao salva em outra aba antes de refazer a alteracao."
      );
      conflictError.code = "SYNC_CONFLICT";
      throw conflictError;
    }
    throw error;
  } finally {
    cloudSaveInFlight = false;
    if (!conflicted && generation !== cloudChangeGeneration) scheduleCloudSave();
  }
}

async function flushCloudState() {
  if (!window.ReduzSimCloud || (!firebaseAuth?.currentUser && !window.ReduzSimDemo?.active)) {
    throw new Error("A sincronizacao segura nao esta disponivel nesta sessao.");
  }
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = null;

  while (cloudSaveInFlight) {
    await new Promise((resolve) => window.setTimeout(resolve, 25));
  }

  await saveCloudStateNow();
  if (JSON.stringify(state) !== lastCloudStateJson) {
    return flushCloudState();
  }
}

async function loadCloudState(options = {}) {
  if (!window.ReduzSimCloud) {
    throw new Error("O modulo de sincronizacao segura nao foi carregado.");
  }
  const payload = await window.ReduzSimCloud.load();
  applyCloudPayload(payload, options);
  return payload;
}

function subscribeCloudState() {
  if (cloudPollTimer || !window.ReduzSimCloud) return;
  cloudPollTimer = window.setInterval(() => {
    pollCloudState().catch((error) => {
      console.error("Cloud poll failed", error);
    });
  }, 15000);
}

function stopCloudStateListener() {
  window.clearTimeout(cloudSaveTimer);
  cloudSaveTimer = null;
  if (cloudPollTimer) window.clearInterval(cloudPollTimer);
  cloudPollTimer = null;
}

let cloudPollInFlight = false;

function canPollCloudState() {
  return Boolean(
    currentUser
    && !document.hidden
    && !el.clientDialog?.open
    && !el.regularizationDialog?.open
    && !el.taskCenterList?.querySelector(".task-week-board.is-dragging")
    && el.taskOverdueWorkspace?.getAttribute("aria-busy") !== "true"
    && !cloudSaveInFlight
    && !cloudSaveTimer
    && JSON.stringify(state) === lastCloudStateJson
  );
}

async function pollCloudState() {
  if (cloudPollInFlight || !canPollCloudState()) return;
  const generation = cloudChangeGeneration;
  const baseline = lastCloudStateJson;
  const accept = () => generation === cloudChangeGeneration
    && baseline === lastCloudStateJson
    && canPollCloudState();
  cloudPollInFlight = true;
  try {
    const payload = await window.ReduzSimCloud.load({ onlyIfChanged: true, accept });
    if (!payload || !accept()) return;
    applyPolledCloudState(payload);
  } finally {
    cloudPollInFlight = false;
  }
}

function applyPolledCloudState(payload) {
  const remoteState = migrateState(payload.state, false);
  if (JSON.stringify(remoteState) === lastCloudStateJson) {
    cloudSessionUser = payload.currentUser || cloudSessionUser;
    return;
  }
  applyCloudPayload(payload, { render: true });
}

function applyCloudPayload(payload, options = {}) {
  const remoteState = migrateState(payload?.state || {}, false);
  isApplyingCloudState = true;
  state = remoteState;
  cloudSessionUser = payload?.currentUser || window.ReduzSimCloud?.getCurrentUser() || null;
  lastCloudStateJson = JSON.stringify(remoteState);
  currentUser = cloudSessionUser
    ? state.users.find((user) => user.id === cloudSessionUser.id) || cloudSessionUser
    : currentUser;
  isApplyingCloudState = false;
  if (options.render && currentUser) renderAll();
}

function showSyncError(error) {
  const message = error?.message || "Nao foi possivel sincronizar os dados.";
  const shouldAlert = !activeSyncIssue || activeSyncIssue.detail !== message;
  activeSyncIssue = {
    id: "active-sync-issue",
    type: "sync",
    title: "Erro de sincronizacao",
    detail: message,
    actorId: currentUser?.id || "",
    visibility: currentUser?.role === "admin" ? "admin" : "team",
    readBy: currentUser?.id ? [currentUser.id] : [],
    createdAt: new Date().toISOString(),
    importanceReason: "Erro de sincronizacao",
    virtual: true,
  };
  if (el.loginStatus) el.loginStatus.textContent = message;
  if (currentUser && el.updatesSection && !el.updatesSection.hidden) renderUpdates();
  if (shouldAlert) {
    window.alert(error?.code === "SYNC_CONFLICT"
      ? message
      : `${message}\n\nA alteracao continua nesta tela. Nao recarregue antes de conferir o rascunho.`);
  }
}

function clearSyncIssue() {
  activeSyncIssue = null;
}

function activityIsWithinRetention(activity = {}) {
  const createdAt = new Date(activity.createdAt).getTime();
  if (!Number.isFinite(createdAt)) return false;
  return createdAt >= Date.now() - 30 * 24 * 60 * 60 * 1000;
}

function taskActivityOptions(task = {}, options = {}) {
  return {
    ...options,
    ownerId: task.ownerId || options.ownerId || "",
    taskId: task.id || options.taskId || "",
    dueDate: task.dueDate || options.dueDate || "",
    taskPriority: normalizeTaskPriority(task.priority),
    taskStatus: localizeLabel(task.status || options.taskStatus || "Pendente"),
  };
}

function deadlineActivityOptions(deadline = {}, options = {}) {
  return {
    ...options,
    ownerId: deadline.ownerId || options.ownerId || "",
    deadlineId: deadline.id || options.deadlineId || "",
    dueDate: deadline.date || options.dueDate || "",
  };
}

function billActivityOptions(bill = {}) {
  const overdue = billEffectiveStatus(bill) === "Vencida";
  return {
    visibility: "admin",
    companyBillId: bill.id || "",
    importanceReason: overdue ? "Conta vencida" : "",
  };
}

function userForFirebaseUser(firebaseUser) {
  if (cloudSessionUser) {
    return state.users.find((user) => user.id === cloudSessionUser.id) || cloudSessionUser;
  }
  const email = firebaseUser?.email?.toLowerCase() || "";
  return activeTeamUsers().find((user) => user.email?.toLowerCase() === email) || null;
}

function bindEvents() {
  el.loginForm.addEventListener("submit", handleLogin);
  el.repairAccessButton?.addEventListener("click", repairAccess);
  el.logoutButton.addEventListener("click", handleLogout);
  el.privacyToggleButton?.addEventListener("click", () => setPrivacyMode(!privacyModeEnabled));
  el.newClientButton.addEventListener("click", () => openClient(createEmptyClient()));
  el.newRegularizationButton.addEventListener("click", () => openRegularizationDialog());
  el.quickInternalTaskButton?.addEventListener("click", openQuickInternalTaskDialog);
  el.addInternalTaskButton.addEventListener("click", () => openInternalTaskDialog());
  el.addMeetingButton.addEventListener("click", () => openMeetingDialog());
  el.addMarketingIdeaButton?.addEventListener("click", () => openMarketingDialog("", "idea"));
  el.addMarketingContentButton?.addEventListener("click", () => openMarketingDialog("", "content"));
  el.marketingSearchInput?.addEventListener("input", renderMarketing);
  [el.marketingOwnerFilter, el.marketingChannelFilter].forEach((input) => {
    input?.addEventListener("change", renderMarketing);
  });
  el.marketingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    saveMarketingItem();
  });
  el.closeMarketingDialogButton?.addEventListener("click", closeMarketingDialog);
  el.cancelMarketingDialogButton?.addEventListener("click", closeMarketingDialog);
  el.deleteMarketingItemButton?.addEventListener("click", deleteMarketingItem);
  el.saveMarketingDraftButton?.addEventListener("click", () => saveMarketingItem({ draft: true }));
  el.marketingFormatChoices?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-marketing-format-choice]");
    if (!button) return;
    const nextFormat = button.dataset.marketingFormatChoice;
    el.marketingFormatInput.value = el.marketingFormatInput.value === nextFormat ? "" : nextFormat;
    renderMarketingFormatChoices(el.marketingFormatInput.value);
  });
  el.marketingPriorityChoices?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-marketing-priority-choice]");
    if (!button) return;
    el.marketingPriorityInput.value = button.dataset.marketingPriorityChoice;
    renderMarketingPriorityChoices(el.marketingPriorityInput.value);
  });
  el.marketingChannelClearButton?.addEventListener("click", () => {
    el.marketingChannelInput.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.checked = false;
    });
    updateMarketingChannelSummary();
  });
  el.marketingChannelDoneButton?.addEventListener("click", () => {
    el.marketingChannelPicker.open = false;
  });
  el.addMarketingTaskButton?.addEventListener("click", addMarketingTaskDraft);
  el.marketingTaskList?.addEventListener("click", handleMarketingTaskClick);
  el.marketingTaskList?.addEventListener("input", handleMarketingTaskInput);
  el.marketingTaskList?.addEventListener("change", handleMarketingTaskChange);
  el.toggleMarketingHistoryButton?.addEventListener("click", () => {
    setMarketingHistoryExpanded(!activeMarketingHistoryExpanded);
  });
  el.previousTaskPeriodButton.addEventListener("click", () => moveTaskPeriod(-1));
  el.nextTaskPeriodButton.addEventListener("click", () => moveTaskPeriod(1));
  el.todayTaskButton.addEventListener("click", () => {
    activeTaskDate = new Date();
    renderTaskCenter();
  });
  el.taskOverdueJump.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToOverdueTasks();
  });
  el.taskOverview.addEventListener("click", (event) => {
    const period = event.target.closest("[data-task-overview-week], [data-jump-to-overdue-tasks]");
    if (!period) return;
    activeTaskDate = new Date();
    renderTaskCenter();
    if (period.hasAttribute("data-jump-to-overdue-tasks")) scrollToOverdueTasks();
    else el.taskOverview.querySelector("[data-task-overview-week]")?.focus({ preventScroll: true });
  });
  el.taskOverdueWorkspace.addEventListener("click", handleOverdueTaskAction);
  el.taskDetailOverlay?.addEventListener("click", (event) => {
    if (event.target === el.taskDetailOverlay) closeTaskDetailDrawer();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !el.taskDetailOverlay?.hidden) closeTaskDetailDrawer();
  });
  el.searchInput.addEventListener("input", renderClients);
  el.clientOrderSelect.addEventListener("change", () => {
    const [key, direction] = el.clientOrderSelect.value.split(":");
    if (key) setClientSort(key, direction);
  });
  el.regularizationSearchInput.addEventListener("input", renderRegularizationClients);
  el.regularizationStatusFilter.addEventListener("change", renderRegularizationClients);
  el.regularizationSort.addEventListener("change", renderRegularizationClients);
  el.regularizationCompactModeButton.addEventListener("click", () => {
    activeRegularizationViewMode = "compact";
    renderRegularizationClients();
  });
  el.regularizationDetailedModeButton.addEventListener("click", () => {
    activeRegularizationViewMode = "detailed";
    renderRegularizationClients();
  });
  document.querySelectorAll("[data-regularization-quick-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeRegularizationQuickFilter = button.dataset.regularizationQuickFilter || "active";
      renderRegularizationClients();
    });
  });
  document.querySelectorAll("[data-regularization-tab]").forEach((button) => {
    button.addEventListener("click", () => switchRegularizationTab(button.dataset.regularizationTab));
  });
  el.toggleRegularizationStatusPicker.addEventListener("click", () => {
    el.regularizationStatusPicker.hidden = !el.regularizationStatusPicker.hidden;
  });
  el.manageRegularizationFieldsButton.addEventListener("click", () => {
    collectRegularizationDialog();
    openRegularizationManager("fields");
  });
  el.manageRegularizationStatusesButton.addEventListener("click", () => {
    collectRegularizationDialog();
    openRegularizationManager("statuses");
  });
  el.addRegularizationManagerItem.addEventListener("click", openRegularizationManagerItemDialog);
  el.linkRegularizationToInssButton.addEventListener("click", linkActiveRegularizationToInss);
  el.addRegularizationChecklistButton.addEventListener("click", () => openRegularizationChecklistDialog());
  el.addRegularizationTaskButton.addEventListener("click", () => openRegularizationTaskDialog());
  el.addRegularizationDeadlineButton.addEventListener("click", () => openRegularizationDeadlineDialog());
  el.addRegularizationHistoryButton.addEventListener("click", addRegularizationManualHistory);
  el.saveRegularizationButton.addEventListener("click", saveActiveRegularization);
  el.deleteRegularizationButton.addEventListener("click", deleteActiveRegularization);
  el.regularizationDialog.querySelectorAll("[data-regularization-field]").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.dataset.regularizationField === "feeValue") {
        input.value = formatCurrencyValue(input.value);
      }
      if (input.dataset.regularizationField === "cpf") {
        const documentType = el.regularizationDialog.querySelector('[data-regularization-field="documentType"]')?.value || "cpf";
        input.value = formatDocumentNumber(input.value, documentType);
      }
    });
  });
  el.regularizationDialog.querySelector('[data-regularization-field="documentType"]').addEventListener("change", (event) => {
    const cpfInput = el.regularizationDialog.querySelector('[data-regularization-field="cpf"]');
    cpfInput.value = formatDocumentNumber(cpfInput.value, event.target.value);
  });
  el.taskSearchInput.addEventListener("input", renderTaskCenter);
  el.taskOwnerFilter.addEventListener("change", renderTaskCenter);
  el.taskClientFilter.addEventListener("change", renderTaskCenter);
  el.taskStatusFilter.addEventListener("change", renderTaskCenter);
  el.taskMineFilterButton.addEventListener("click", () => {
    taskMineOnly = !taskMineOnly;
    renderTaskCenter();
  });
  el.updatesSearchInput.addEventListener("input", renderUpdates);
  el.updatesReadFilter.addEventListener("click", () => {
    el.updatesReadFilter.value = el.updatesReadFilter.value === "unread" ? "" : "unread";
    renderUpdates();
  });
  el.updatesPeriodFilter.addEventListener("change", renderUpdates);
  el.updatesUserFilter.addEventListener("change", renderUpdates);
  el.updatesTypeFilter.addEventListener("change", renderUpdates);
  el.updatesImportantFilterButton.addEventListener("click", () => {
    updatesImportantOnly = !updatesImportantOnly;
    renderUpdates();
  });
  el.markAllUpdatesReadButton.addEventListener("click", markAllActivitiesRead);
  el.addGuidanceButton.addEventListener("click", () => openGuidanceDialog());
  el.searchGuidanceButton.addEventListener("click", answerGuidanceQuestion);
  el.guidanceQuestionInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    answerGuidanceQuestion();
  });
  el.guidanceSearchInput.addEventListener("input", renderGuidance);
  el.guidanceStageFilter.addEventListener("change", renderGuidance);
  el.guidanceStatusFilter.addEventListener("change", renderGuidance);
  [el.dataServiceFilter, el.dataPeriodFilter, el.dataWorkStatusFilter, el.dataStateFilter, el.dataDestinationFilter, el.dataDocumentFilter, el.dataOriginFilter].forEach((input) => {
    input.addEventListener("change", () => {
      activeDataDrilldown = null;
      renderDataDashboard();
    });
  });
  el.exportDataButton.addEventListener("click", exportDataDashboardCsv);
  el.goalsYearSelect.addEventListener("change", () => {
    activeGoalsYear = el.goalsYearSelect.value || "2026";
    const current = currentMonthKey();
    activeGoalsMonth = current.startsWith(activeGoalsYear) ? current : `${activeGoalsYear}-01`;
    renderGoalsDashboard();
  });
  el.goalsMonthSelect.addEventListener("change", () => {
    activeGoalsMonth = el.goalsMonthSelect.value || activeGoalsMonth;
    renderGoalsDashboard();
  });
  el.goalsPrevMonthButton.addEventListener("click", () => shiftGoalMonth(-1));
  el.goalsNextMonthButton.addEventListener("click", () => shiftGoalMonth(1));
  el.editGoalsButton.addEventListener("click", openGoalsDialog);
  el.billsPrevMonthButton.addEventListener("click", () => shiftBillsMonth(-1));
  el.billsNextMonthButton.addEventListener("click", () => shiftBillsMonth(1));
  el.billsSearchInput.addEventListener("input", renderBillsDashboard);
  el.exportBillsButton.addEventListener("click", exportBillsCsv);
  el.copyPreviousBillsButton.addEventListener("click", copyPreviousMonthBills);
  el.manageBillCategoriesButton?.addEventListener("click", openBillCategoriesDialog);
  el.manageBillCategoriesFromChartButton?.addEventListener("click", openBillCategoriesDialog);
  el.closeBillCategoriesButton?.addEventListener("click", closeBillCategoriesDialog);
  el.finishBillCategoriesButton?.addEventListener("click", closeBillCategoriesDialog);
  el.newBillCategoryColorButton?.addEventListener("click", () => toggleBillCategoryPalette("new"));
  el.newBillCategoryName?.addEventListener("input", updateNewBillCategoryState);
  el.createBillCategoryButton?.addEventListener("click", createBillCategory);
  el.newBillCategoryPalette?.addEventListener("click", handleBillCategoryPaletteClick);
  el.newBillCategoryPalette?.addEventListener("input", handleBillCategoryCustomColor);
  el.billCategoriesList?.addEventListener("click", handleBillCategoryListClick);
  el.billCategoriesList?.addEventListener("change", handleBillCategoryListChange);
  el.addBillButton.addEventListener("click", () => openBillDialog());
  document.querySelectorAll("[data-bill-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeBillsStatusFilter = button.dataset.billFilter || "";
      renderBillsDashboard();
    });
  });
  document.querySelectorAll("[data-client-quick-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeClientQuickFilter = button.dataset.clientQuickFilter || "active";
      renderClients();
    });
  });
  el.metricsGrid?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-client-metric-filter]");
    if (!button) return;
    activeClientQuickFilter = button.dataset.clientMetricFilter || "active";
    renderClients();
  });
  el.saveClientButton.addEventListener("click", saveActiveClient);
  el.clientDialog.addEventListener("close", () => {
    if (!clientViewNeedsRender) return;
    clientViewNeedsRender = false;
    renderAll();
  });
  el.deleteClientButton.addEventListener("click", deleteActiveClient);
  el.openStatusPicker.addEventListener("click", () => {
    setStatusPickerExpanded(el.statusPicker.hidden);
  });
  el.addStatusFromSummary?.addEventListener("click", () => {
    setStatusPickerExpanded(true);
    el.statusPicker.querySelector("[data-toggle-status]:not(:checked), #newStatusName")?.focus();
  });
  el.generateMonthsButton.addEventListener("click", generateMonthsFromWorkDates);
  el.addMonthButton.addEventListener("click", addMonthlyRow);
  el.addTaskButton.addEventListener("click", () => {
    openClientTaskDialog();
  });
  el.addDeadlineButton.addEventListener("click", () => {
    openClientDeadlineDialog();
  });
  el.clientTaskFilters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-client-work-filter]");
    if (!button) return;
    activeClientWorkFilter = button.dataset.clientWorkFilter || "all";
    renderTasks();
  });
  el.newNoteAuthor.addEventListener("change", () => setNewNoteAuthorError(false));
  el.newNotePinButton?.addEventListener("click", () => {
    newClientNotePinned = !newClientNotePinned;
    renderNewNotePinButton();
  });
  el.noteSearchInput?.addEventListener("input", () => {
    activeClientNoteSearch = el.noteSearchInput.value;
    renderNotes();
  });
  el.newNoteText?.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      addNote();
    }
  });
  el.addNoteButton.addEventListener("click", addNote);
  el.addFinanceMessageButton.addEventListener("click", addFinanceMessage);
  el.newFinanceMessageText?.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      addFinanceMessage();
    }
  });
  document.querySelectorAll("[data-finance-condition]").forEach((button) => {
    button.addEventListener("click", () => {
      const installments = document.querySelector('select[data-field="installments"]');
      if (!installments) return;
      const currentCount = financeInstallmentCount(installments.value);
      installments.value = button.dataset.financeCondition === "installments" && currentCount < 2 ? "2" : button.dataset.financeCondition === "cash" ? "1" : String(currentCount);
      installments.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });
  document.querySelectorAll("[data-finance-payment-method]").forEach((button) => {
    button.addEventListener("click", () => {
      const paymentMethod = document.querySelector('select[data-field="paymentMethod"]');
      if (!paymentMethod) return;
      paymentMethod.value = button.dataset.financePaymentMethod || "";
      paymentMethod.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });
  document.querySelectorAll("[data-finance-installment-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const installments = document.querySelector('select[data-field="installments"]');
      if (!installments) return;
      const step = Number(button.dataset.financeInstallmentStep) || 0;
      installments.value = String(Math.max(1, Math.min(20, financeInstallmentCount(installments.value) + step)));
      installments.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });
  el.addHistoryButton.addEventListener("click", addManualHistory);
  el.newHistoryText.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addManualHistory();
  });
  el.addStatusButton.addEventListener("click", openStatusDialog);
  el.addUserButton.addEventListener("click", openUserDialog);
  el.saveAccountPasswordButton.addEventListener("click", changeOwnPassword);
  document.querySelectorAll("[data-destination-option]").forEach((input) => {
    input.addEventListener("change", syncDestinationOptions);
  });
  el.clientDestinationToggle?.addEventListener("click", () => {
    setDestinationMenuExpanded(el.clientDestinationMenu?.hidden !== false);
  });
  el.clientDestinationSelection?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-destination]");
    if (!button) return;
    const option = Array.from(document.querySelectorAll("[data-destination-option]"))
      .find((input) => input.value === button.dataset.removeDestination);
    if (!option) return;
    option.checked = false;
    syncDestinationOptions();
  });
  document.querySelectorAll("[data-client-choice-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = button.dataset.clientChoiceField;
      const input = document.querySelector(`select[data-field="${field}"]`);
      if (!input) return;
      input.value = button.dataset.clientChoiceValue || "";
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchSection(button.dataset.section));
  });
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });
  el.copyClientDocumentButton.addEventListener("click", copyClientDocument);
  el.copyClientCnoButton.addEventListener("click", copyClientCno);
  document.querySelectorAll("[data-field]").forEach((input) => {
    const syncField = () => {
      if (!activeClient) return;
      const field = input.dataset.field;
      if (field === "cpf") syncDocumentTypeFromNumber(input.value);
      const formattedValue = field === "cno" ? formatClientCnoInput(input) : formatFieldValue(field, input.value);
      input.value = field === "area"
        ? areaInputValue(formattedValue)
        : input.hasAttribute("data-currency-compact")
          ? currencyInputValue(formattedValue)
          : formattedValue;
      activeClient[field] = formattedValue;
      if (field === "clientName") {
        el.clientDialogTitle.textContent = compactClientDisplayName(formattedValue) || "Novo cliente";
      }
      if (field === "documentType") {
        const documentInput = document.querySelector('[data-field="cpf"]');
        if (documentInput) {
          documentInput.value = formatFieldValue("cpf", documentInput.value);
          activeClient.cpf = documentInput.value;
        }
      }
      if (["documentType", "workType", "concrete"].includes(field)) renderClientWorkControls();
      if (["cpf", "documentType"].includes(field)) renderClientDocumentCopy();
      if (field === "cno") renderClientCnoCopy();
      if (["startDate", "endDate"].includes(field)) renderClientWorkDuration();
      if (["clientName", "destination", "state", "area", "cpf", "contractClosedDate"].includes(field)) renderClientDialogMeta();
      if (field === "clientOrigin" || field === "hasReferralCommission") syncReferralCommissionFields();
      if (field === "installments") {
        const count = financeInstallmentCount(formattedValue);
        activeClient.financePaidInstallments = activeClient.financeStatus === "Pago"
          ? count
          : normalizeFinancePaidInstallments(activeClient.financePaidInstallments, formattedValue, activeClient.financeStatus);
        if (activeClient.financePaidInstallments >= count && activeClient.financePaidInstallments > 0) {
          activeClient.financeStatus = "Pago";
          const statusInput = document.querySelector('select[data-field="financeStatus"]');
          if (statusInput) statusInput.value = "Pago";
        }
      }
      if (field === "financeStatus") {
        const count = financeInstallmentCount(activeClient.installments);
        activeClient.financePaidInstallments = formattedValue === "Pago"
          ? count
          : Math.min(normalizeFinancePaidInstallments(activeClient.financePaidInstallments, activeClient.installments, formattedValue), Math.max(0, count - 1));
      }
      if (["paymentMethod", "installments", "financeStatus"].includes(field) && applyAutomaticCreditCardPaymentState(activeClient)) {
        const statusInput = document.querySelector('select[data-field="financeStatus"]');
        if (statusInput) statusInput.value = "Pago";
      }
      if (["feeValue", "inssOriginalValue", "inssReducedValue", "paymentMethod", "installments", "financeStatus", "contractClosedDate"].includes(field)) renderInssReduction();
    };
    input.addEventListener("input", syncField);
    input.addEventListener("change", syncField);
  });
}

function syncDocumentTypeFromNumber(value) {
  if (onlyDigits(value).length <= 11 || activeClient.documentType === "cnpj") return;
  activeClient.documentType = "cnpj";
  const documentTypeInput = document.querySelector('[data-field="documentType"]');
  if (documentTypeInput) documentTypeInput.value = "cnpj";
  renderClientWorkControls();
}

function renderClientDocumentCopy(copied = false) {
  renderClientNumberCopy("cpf", el.copyClientDocumentButton, el.clientDocumentCopyStatus, "CPF/CNPJ", copied);
}

async function copyClientDocument() {
  return copyClientNumber("cpf", el.clientDocumentCopyStatus, "CPF/CNPJ", renderClientDocumentCopy);
}

function renderClientCnoCopy(copied = false) {
  renderClientNumberCopy("cno", el.copyClientCnoButton, el.clientCnoCopyStatus, "CNO", copied);
}

async function copyClientCno() {
  return copyClientNumber("cno", el.clientCnoCopyStatus, "CNO", renderClientCnoCopy);
}

function renderClientNumberCopy(field, button, status, name, copied) {
  const digits = onlyDigits(el.clientDialog.querySelector(`[data-field="${field}"]`)?.value);
  button.disabled = !digits;
  button.dataset.copied = String(copied && Boolean(digits));
  const label = copied && digits ? `${name} copiado sem pontuação` : `Copiar ${name} sem pontuação`;
  button.title = label;
  button.setAttribute("aria-label", label);
  status.textContent = copied && digits ? label : "";
}

async function copyClientNumber(field, status, name, renderCopy) {
  const input = el.clientDialog.querySelector(`[data-field="${field}"]`);
  const digits = onlyDigits(input?.value);
  if (!digits) return;
  const client = activeClient;
  status.textContent = "";
  try {
    await navigator.clipboard.writeText(digits);
    if (activeClient === client && onlyDigits(input.value) === digits) renderCopy(true);
  } catch {
    prompt(`Copie o ${name} sem pontuação:`, digits);
  }
}

function syncReferralCommissionFields() {
  if (
    !activeClient ||
    !el.referrerField ||
    !el.hasReferralCommissionField ||
    !el.referralCommissionValueField ||
    !el.commissionPaidField
  ) return;
  const isReferral = activeClient.clientOrigin === "Indicação";
  const hasCommission = isReferral && activeClient.hasReferralCommission === "Sim";
  el.referrerField.hidden = !isReferral;
  el.hasReferralCommissionField.hidden = !isReferral;
  el.referralCommissionValueField.hidden = !hasCommission;
  el.commissionPaidField.hidden = !hasCommission;
  if (isReferral && hasCommission) return;
  if (!isReferral) {
    activeClient.referrer = "";
    activeClient.hasReferralCommission = "";
    const referrerInput = document.querySelector('[data-field="referrer"]');
    const commissionChoiceInput = document.querySelector('[data-field="hasReferralCommission"]');
    if (referrerInput) referrerInput.value = "";
    if (commissionChoiceInput) commissionChoiceInput.value = "";
  }
  activeClient.referralCommission = "";
  activeClient.commissionPaid = "";
  const commissionValueInput = document.querySelector('[data-field="referralCommission"]');
  const commissionPaidInput = document.querySelector('[data-field="commissionPaid"]');
  if (commissionValueInput) commissionValueInput.value = "";
  if (commissionPaidInput) commissionPaidInput.value = "";
}

async function handleLogin(event) {
  event.preventDefault();
  window.location.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
}

function repairAccess() {
  window.location.replace("/login");
}

async function handleLogout() {
  if (window.ReduzSimDemo?.active) {
    window.ReduzSimDemo.reset();
    return;
  }
  stopCloudStateListener();
  if (firebaseAuth?.currentUser) {
    await firebaseAuth.signOut().catch(() => {});
  }
  await window.ReduzSimCloud?.logout();
  localStorage.removeItem(STORAGE_KEY);
  LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  sessionStorage.removeItem(SESSION_KEY);
  currentUser = null;
  cloudSessionUser = null;
  lastCloudStateJson = "";
  window.location.replace("/login");
}

function showLogin() {
  el.loginView.hidden = false;
  el.appView.hidden = true;
  el.loginView.style.display = "grid";
  el.appView.style.display = "none";
}

function showApp() {
  el.loginView.hidden = true;
  el.appView.hidden = false;
  el.loginView.style.display = "none";
  el.appView.style.removeProperty("display");
  setPrivacyMode(false);
  updateCurrentUserDisplay();
  configureNavigationForRole();
  renderAll();
}

function setPrivacyMode(enabled) {
  const nextPrivacyMode = Boolean(enabled);
  const privacyModeChanged = nextPrivacyMode !== privacyModeEnabled;
  privacyModeEnabled = nextPrivacyMode;
  if (privacyModeEnabled && privacyModeChanged) privacyVisualSeed = createPrivacyVisualSeed();
  if (!privacyModeEnabled) privacyVisualSeed = 0;
  document.body.classList.toggle("privacy-mode", privacyModeEnabled);
  el.appView?.classList.toggle("privacy-mode", privacyModeEnabled);

  if (el.privacyToggleButton) {
    const label = privacyModeEnabled ? "Privacidade ativa" : "Dados visíveis";
    const action = privacyModeEnabled ? "Mostrar dados protegidos" : "Ocultar dados para apresentação";
    el.privacyToggleButton.setAttribute("aria-pressed", String(privacyModeEnabled));
    el.privacyToggleButton.setAttribute("aria-label", action);
    el.privacyToggleButton.title = action;
    el.privacyToggleButton.innerHTML = `<i data-lucide="${privacyModeEnabled ? "eye-off" : "eye"}"></i><span id="privacyToggleLabel">${label}</span>`;
    el.privacyToggleLabel = document.getElementById("privacyToggleLabel");
  }

  if (privacyModeChanged && currentUser) renderPrivacySensitiveViews();
  refreshIcons();
}

function createPrivacyVisualSeed() {
  if (window.crypto?.getRandomValues) {
    const values = new Uint32Array(1);
    window.crypto.getRandomValues(values);
    return values[0] || 1;
  }
  return Math.max(1, Math.floor(Math.random() * 0xffffffff));
}

function privacyVisualUnit(key) {
  let hash = (privacyVisualSeed || 1) >>> 0;
  String(key || "visual").split("").forEach((character) => {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  });
  hash += hash << 13;
  hash ^= hash >>> 7;
  hash += hash << 3;
  hash ^= hash >>> 17;
  hash += hash << 5;
  return (hash >>> 0) / 0xffffffff;
}

function privacyVisualNumber(key, minimum, maximum) {
  const min = Number(minimum) || 0;
  const max = Math.max(min, Number(maximum) || min);
  return min + (max - min) * privacyVisualUnit(key);
}

function privacyVisualInteger(key, minimum, maximum) {
  return Math.round(privacyVisualNumber(key, minimum, maximum));
}

function privacyVisualPercent(key, minimum = 12, maximum = 92) {
  return privacyVisualNumber(key, minimum, maximum);
}

function renderPrivacySensitiveViews() {
  renderTaskCenter();
  renderUpdates();
  renderDataDashboard();
  renderGoalsDashboard();
}

function updateCurrentUserDisplay() {
  const roleLabel = currentUser.role === "admin" ? "Administrador" : "Usuário";
  el.currentUserLabel.innerHTML = `<strong>${escapeHtml(currentUser.name)}</strong><small>${roleLabel}</small>`;
  if (el.currentUserAvatar) el.currentUserAvatar.textContent = userInitials(currentUser.name || currentUser.email);
  if (el.systemVersionLabel) el.systemVersionLabel.textContent = APP_VERSION;
}

function currentAppVersion() {
  try {
    const script = document.currentScript || document.querySelector('script[src*="app.js"]');
    const version = new URL(script?.src || "", window.location.href).searchParams.get("v");
    return version ? `v${String(version).replace(/^v/i, "")}` : "local";
  } catch {
    return "local";
  }
}

function configureNavigationForRole() {
  const isAdmin = currentUser.role === "admin";
  const statusNavItem = document.querySelector('[data-section="statusSection"]');
  const billsNavItem = document.querySelector('[data-section="billsSection"]');
  if (statusNavItem) statusNavItem.style.display = isAdmin ? "" : "none";
  if (billsNavItem) billsNavItem.style.display = isAdmin ? "" : "none";
  document.querySelector('[data-section="usersSection"]').style.display = isAdmin && !window.ReduzSimDemo?.active ? "" : "none";
  document.querySelector('[data-section="accountSection"]').style.display = isAdmin || window.ReduzSimDemo?.active ? "none" : "";
  el.addUserButton.style.display = "none";
  el.addGuidanceButton.style.display = isAdmin ? "" : "none";
  el.editGoalsButton.style.display = isAdmin ? "" : "none";
  document.querySelectorAll(".admin-only-control").forEach((control) => {
    control.hidden = !isAdmin;
  });

  const activeSection = document.querySelector(".nav-item.active")?.dataset.section;
  if ((!isAdmin && ["usersSection", "statusSection", "billsSection"].includes(activeSection)) || (isAdmin && activeSection === "accountSection")) {
    switchSection("clientsSection");
  }
}

function renderAll() {
  renderMetrics();
  renderClients();
  renderRegularizationClients();
  renderTaskCenter();
  renderMarketing();
  renderTaskNavSignals();
  renderUpdates();
  renderGuidance();
  renderDataDashboard();
  renderGoalsDashboard();
  renderBillsDashboard();
  renderStatusManager();
  renderUserManager();
  renderAccount();
  refreshIcons();
}

function renderClientFilterOptions() {
  const selectedOwner = el.ownerFilter.value;
  const selectedState = el.stateFilter.value;
  el.ownerFilter.innerHTML = `<option value="">Todos os responsáveis</option>${state.users
    .map((user) => `<option value="${user.id}">${escapeHtml(user.name)}</option>`)
    .join("")}<option value="missing">Sem responsável</option>`;
  el.ownerFilter.value = selectedOwner;
  el.stateFilter.innerHTML = `<option value="">Todos os estados</option>${brazilianStates()
    .map((stateValue) => `<option value="${stateValue}">${stateValue}</option>`)
    .join("")}<option value="missing">Sem estado</option>`;
  el.stateFilter.value = selectedState;
}

function renderMetrics() {
  const activeClients = state.clients.filter((client) => !isClientFinished(client));
  const finishedClients = state.clients.filter(isClientFinished).length;
  const openTaskCount = activeClients.reduce((total, client) => total + clientCurrentMonthOpenTasks(client).length, 0);
  const deadlineCount = activeClients.reduce((total, client) => total + clientOpenDeadlines(client).length, 0);
  const stats = [
    { label: "Ativos", value: activeClients.length, hint: "obras em andamento", filter: "active" },
    { label: "Com tarefa", value: openTaskCount, hint: "tarefas abertas neste mês", filter: "tasks" },
    { label: "Com prazo", value: deadlineCount, hint: "prazos em aberto", filter: "deadlines" },
    { label: "Sem status", value: activeClients.filter((client) => !getClientStatuses(client).length).length, hint: "precisam de triagem", filter: "no-status" },
    { label: "Finalizados", value: finishedClients, hint: "processos concluídos", filter: "finished" },
  ];
  el.metricsGrid.innerHTML = stats
    .map((stat) => `
      <button class="metric ${activeClientQuickFilter === stat.filter ? "active" : ""}" type="button" data-client-metric-filter="${stat.filter}" aria-pressed="${activeClientQuickFilter === stat.filter}">
        <span>${escapeHtml(stat.label)}</span>
        <strong>${stat.value}</strong>
        <small>${escapeHtml(stat.hint)}</small>
      </button>
    `)
    .join("");
}

function renderAttentionPanel() {
  if (!el.attentionPanel) return;
  const items = state.clients
    .filter((client) => !isClientFinished(client))
    .map((client) => ({ client, reasons: clientAttentionReasons(client), score: clientUrgencyScore(client) }))
    .filter((item) => item.reasons.length)
    .sort((a, b) => b.score - a.score || clientCreatedTime(b.client) - clientCreatedTime(a.client))
    .slice(0, 8);

  el.attentionPanel.innerHTML = `
    <div class="attention-heading">
      <div>
        <p class="eyebrow">Atenção de hoje</p>
        <h2>Prioridades do INSS de obras</h2>
      </div>
      <span>${items.length ? `${items.length} cliente(s)` : "Tudo certo"}</span>
    </div>
    <div class="attention-list">
      ${
        items.length
          ? items
              .map(
                ({ client, reasons }) => `
                  <button class="attention-item" type="button" data-open-client="${client.id}">
                    <strong>${escapeHtml(client.clientName || "Cliente sem nome")}</strong>
                    <span>${reasons.slice(0, 3).map((reason) => `<mark class="${reason.tone}">${escapeHtml(reason.label)}</mark>`).join("")}</span>
                  </button>
                `
              )
              .join("")
          : `<p class="empty-state compact">Nenhuma urgência automática encontrada.</p>`
      }
    </div>
  `;
  refreshIcons();
}

function legacyRenderDataDashboard() {
  const data = inssDataSummary();
  el.dataSummary.innerHTML = [
    ["Metragem total", formatAreaTotal(data.totalArea)],
    ["Economia bruta total", calculatedCurrency(data.grossEconomyTotal)],
    ["Contratos fechados", data.totalWorks],
    ["Honorários totais", calculatedCurrency(data.totalFees)],
  ]
    .map(([label, value]) => `<article class="data-total"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");

  el.dataPanels.innerHTML = [
    dataPanel("Contratos fechados por mês", data.monthlyWorks, (row) => `${row.count} contrato(s)`),
    dataPanel("Obras por estado", data.byState, (row) => `${row.count} obra(s)`),
    dataPanel("Obras por destinação", data.byDestination, (row) => `${row.count} obra(s)`),
    dataPanel("PF ou PJ", data.byDocumentType, (row) => `${row.count} cliente(s)`),
    dataPanel("Origem dos clientes", data.byOrigin, (row) => `${row.count} cliente(s)`),
  ].join("");
  refreshIcons();
}

function legacyInssDataSummary() {
  const summary = {
    totalArea: 0,
    grossEconomyTotal: 0,
    totalWorks: state.clients.length,
    totalFees: 0,
    monthlyWorks: new Map(),
    byState: new Map(),
    byDestination: new Map(),
    byDocumentType: new Map(),
    byOrigin: new Map(),
  };

  state.clients.forEach((client) => {
    summary.totalArea += areaAmount(client.area);
    summary.totalFees += currencyAmount(client.feeValue) || 0;

    const original = currencyAmount(client.inssOriginalValue);
    const reduced = currencyAmount(client.inssReducedValue);
    if (original !== null && reduced !== null) summary.grossEconomyTotal += original - reduced;

    incrementDataMap(summary.monthlyWorks, contractClosedMonthLabel(client));
    incrementDataMap(summary.byState, client.state || "Sem estado");
    const destinations = destinationList(client.destination);
    (destinations.length ? destinations : ["Sem destinação"]).forEach((destination) => incrementDataMap(summary.byDestination, destination));
    incrementDataMap(summary.byDocumentType, documentTypeForClient(client) === "cnpj" ? "PJ" : "PF");
    incrementDataMap(summary.byOrigin, client.clientOrigin || "Sem origem");
  });

  return {
    ...summary,
    monthlyWorks: mapToSortedRows(summary.monthlyWorks, "date"),
    byState: mapToSortedRows(summary.byState),
    byDestination: mapToSortedRows(summary.byDestination),
    byDocumentType: mapToSortedRows(summary.byDocumentType),
    byOrigin: mapToSortedRows(summary.byOrigin),
  };
}

function legacyDataPanel(title, rows, valueFormatter) {
  return `
    <article class="data-panel">
      <h3>${escapeHtml(title)}</h3>
      <div class="data-list">
        ${
          rows.length
            ? rows.map((row) => dataRow(row.label, valueFormatter(row), row.percent)).join("")
            : `<p class="empty-state compact">Nenhum dado cadastrado.</p>`
        }
      </div>
    </article>
  `;
}

function legacyDataRow(label, value, percent) {
  return `
    <div class="data-row">
      <div>
        <strong>${escapeHtml(label)}</strong>
        <span>${escapeHtml(value)}</span>
      </div>
      <div class="data-bar" aria-hidden="true"><span style="width:${percent}%"></span></div>
    </div>
  `;
}

function legacyIncrementDataMap(map, key) {
  const label = key || "Não informado";
  map.set(label, (map.get(label) || 0) + 1);
}

function legacyMapToSortedRows(map, mode = "count") {
  const values = [...map.entries()].map(([label, count]) => ({ label, count }));
  const max = Math.max(...values.map((row) => row.count), 1);
  return values
    .map((row) => ({ ...row, percent: Math.max(8, Math.round((row.count / max) * 100)) }))
    .sort((a, b) => {
      const aMissing = normalize(a.label).startsWith("sem ");
      const bMissing = normalize(b.label).startsWith("sem ");
      if (aMissing !== bMissing) return Number(aMissing) - Number(bMissing);
      return mode === "date" ? a.label.localeCompare(b.label, "pt-BR") : b.count - a.count || a.label.localeCompare(b.label, "pt-BR");
    });
}

function monthLabel(dateValue) {
  const date = dateValue ? new Date(dateValue) : new Date();
  if (Number.isNaN(date.getTime())) return "Sem data";
  return date.toLocaleDateString("pt-BR", { month: "2-digit", year: "numeric" });
}

function contractClosedMonthLabel(client = {}) {
  return client.contractClosedDate ? monthLabel(client.contractClosedDate) : "Sem fechamento informado";
}

function areaAmount(value) {
  const digits = onlyDigits(value);
  return digits ? Number(digits) / 100 : 0;
}

function formatAreaTotal(value) {
  return `${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m²`;
}

function renderDataDashboard() {
  if (!el.dataSummary || !el.dataPanels) return;
  try {
    renderDataFilterOptions();
    const data = inssDataSummary();
    el.dataSummary.innerHTML = renderDataSummary(data);
    el.dataQualityPanel.innerHTML = renderDataQualityPanel(data);
    el.dataPanels.innerHTML = [
      reportMonthlyContractsPanel(data),
      reportMonthlyFeesPanel(data),
      reportHorizontalPanel("Localização", "Obras por estado", data.byState, "byState", data.totalWorks, { badge: dataDisplayPeriodLabel() }),
      reportDonutPanel("Comercial", "Origem dos clientes", data.byOrigin, "byOrigin", data.totalWorks, { badge: false }),
      reportDestinationPanel(data.byDestination, data.totalWorks),
      reportClientProfilePanel(data),
    ].join("");
    if (el.dataTicketPanels) el.dataTicketPanels.innerHTML = renderDataTicketPanels(data);
    if (el.dataReportFooter) el.dataReportFooter.innerHTML = "";
    renderDataDrilldown();
    bindDataDashboardActions();
    refreshIcons();
  } catch (error) {
    console.error(error);
    el.dataSummary.innerHTML = `<p class="empty-state compact">Não foi possível carregar os relatórios. Atualize a página e tente novamente.</p>`;
    if (el.dataQualityPanel) el.dataQualityPanel.innerHTML = "";
    if (el.dataPanels) el.dataPanels.innerHTML = "";
    if (el.dataTicketPanels) el.dataTicketPanels.innerHTML = "";
    if (el.dataReportFooter) el.dataReportFooter.innerHTML = "";
  }
}

function ensureDataTicketPanels() {
  if (el.dataTicketPanels) return el.dataTicketPanels;
  const existing = document.getElementById("dataTicketPanels");
  if (existing) {
    el.dataTicketPanels = existing;
    return existing;
  }
  if (!el.dataPanels) return null;
  const container = document.createElement("div");
  container.id = "dataTicketPanels";
  container.className = "data-ticket-panels";
  el.dataPanels.insertAdjacentElement("beforebegin", container);
  el.dataTicketPanels = container;
  return container;
}

function renderDataFilterOptions() {
  const records = dataRecordsForSelectedService();
  renderDataPeriodOptions(records);
  setDataSelectOptions(el.dataStateFilter, "Todos os estados", sortedDataRecordValues(records, (record) => record.state || "Sem estado"));
  setDataSelectOptions(el.dataDestinationFilter, "Todas as destinações", sortedDataRecordValues(records, (record) => {
    const destinations = destinationList(record.destination);
    return destinations.length ? destinations : ["Sem destinação"];
  }));
  setDataSelectOptions(el.dataOriginFilter, "Todas as origens", sortedDataRecordValues(records, (record) => record.clientOrigin || "Sem origem"));
}

function renderDataPeriodOptions(records = dataAllRecords()) {
  const selected = el.dataPeriodFilter.value;
  const monthKeys = new Set();
  records.forEach((record) => {
    const monthKey = dataMonthKey(record.contractClosedDate);
    if (monthKey) monthKeys.add(monthKey);
  });
  const monthOptions = [...monthKeys].sort((a, b) => b.localeCompare(a));
  const currentYear = String(new Date().getFullYear());
  const yearOptions = [...new Set(monthOptions.map((monthKey) => monthKey.slice(0, 4)))]
    .filter((year) => year && year !== currentYear)
    .sort((a, b) => b.localeCompare(a));
  el.dataPeriodFilter.innerHTML = `
    <option value="">Todo período</option>
    <option value="month">Este mês</option>
    <option value="year">Este ano</option>
    <option value="last12">Últimos 12 meses</option>
    ${yearOptions.map((year) => `<option value="year:${escapeAttr(year)}">Ano de ${escapeHtml(year)}</option>`).join("")}
    ${monthOptions.map((monthKey) => `<option value="month:${escapeAttr(monthKey)}">${escapeHtml(dataMonthOptionLabel(monthKey))}</option>`).join("")}
  `;
  const validValues = [
    "",
    "month",
    "year",
    "last12",
    ...yearOptions.map((year) => `year:${year}`),
    ...monthOptions.map((monthKey) => `month:${monthKey}`),
  ];
  el.dataPeriodFilter.value = validValues.includes(selected) ? selected : "";
}

function setDataSelectOptions(select, allLabel, values) {
  const selected = select.value;
  const options = [...new Set(values)].filter(Boolean);
  select.innerHTML = `<option value="">${escapeHtml(allLabel)}</option>${options
    .map((value) => `<option value="${escapeAttr(value)}">${escapeHtml(value)}</option>`)
    .join("")}`;
  select.value = options.includes(selected) ? selected : "";
}

function sortedDataValues(getValues) {
  return state.clients
    .flatMap((client) => {
      const value = getValues(client);
      return Array.isArray(value) ? value : [value];
    })
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function sortedDataRecordValues(records, getValues) {
  return records
    .flatMap((record) => {
      const value = getValues(record);
      return Array.isArray(value) ? value : [value];
    })
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function renderDataSummary(data) {
  const workLabel = data.totalWorks === 1 ? "obra" : "obras";
  const totals = [
    { label: "Contratos fechados", value: data.withContractDate, hintHtml: `<span class="data-sensitive-inline">${data.pfCount} PF · ${data.pjCount} PJ</span>`, tone: "works", icon: "file-check-2" },
    { label: "Honorários totais", value: calculatedCurrency(data.totalFees), hint: "Soma dos honorários preenchidos", tone: "fees", icon: "user-round" },
    { label: "Ticket médio", value: calculatedCurrency(data.ticketAverage), hint: "Honorários por contrato fechado", tone: "ticket", icon: "crosshair" },
    { label: "Metragem total", value: formatAreaTotal(data.totalArea), hint: "Somente obras filtradas", tone: "area", icon: "ruler" },
  ];
  return `
    <article class="data-total report-metric tone-economy data-economy-card">
      <header>
        <span>Economia bruta gerada</span>
        <small>${escapeHtml(dataDisplayPeriodLabel())}</small>
      </header>
      <div>
        <strong>${escapeHtml(calculatedCurrency(data.grossEconomyTotal))}</strong>
        <p>INSS sem redução menos INSS com redução · <span class="data-sensitive-inline">${data.totalWorks} ${workLabel}</span></p>
      </div>
    </article>
    ${totals.map(renderDataTotal).join("")}
  `;
}

function renderDataTotal(item) {
  return `
    <article class="data-total report-metric tone-${item.tone}">
      <span class="report-metric-icon"><i data-lucide="${escapeAttr(item.icon)}"></i></span>
      <span class="data-summary-label">${escapeHtml(item.label)}</span>
      <div class="data-summary-value">
        <strong>${escapeHtml(String(item.value))}</strong>
        <small>${item.hintHtml || escapeHtml(item.hint)}</small>
      </div>
    </article>
  `;
}

function renderDataQualityPanel(data) {
  const items = data.quality;
  const missingCount = items.reduce((sum, item) => sum + item.count, 0);
  const summary = missingCount
    ? "Há cadastros que precisam de conferência."
    : "Todos os cadastros estão completos.";
  return `
    <section class="data-quality-card ${missingCount ? "has-issues" : "is-complete"}">
      <header class="data-quality-heading">
        <span class="data-quality-status"><i data-lucide="${missingCount ? "triangle-alert" : "check"}"></i></span>
        <div>
          <h3>Conferência dos dados</h3>
          <p>${escapeHtml(summary)}</p>
        </div>
        <time>Última atualização: ${escapeHtml(formatDateTime(new Date().toISOString()))}</time>
      </header>
      <div class="data-quality-list">
        ${items.map(renderDataQualityItem).join("")}
      </div>
    </section>
  `;
}

function renderDataQualityItem(item) {
  return `
    <button class="data-quality-item ${item.count ? "needs-attention" : ""}" type="button" data-data-quality="${item.key}">
      <span>${escapeHtml(item.label)}</span>
      <strong>${item.count}</strong>
    </button>
  `;
}

function dataQualityMeta(key) {
  return (
    {
      contract: { icon: "triangle-alert", tone: "danger" },
      area: { icon: "ruler", tone: "warning" },
      economy: { icon: "circle-dollar-sign", tone: "purple" },
      fees: { icon: "user-round", tone: "blue" },
      state: { icon: "map-pin", tone: "green" },
      origin: { icon: "building-2", tone: "neutral" },
    }[key] || { icon: "info", tone: "neutral" }
  );
}

function bindDataDashboardActions() {
  el.dataPanels.querySelectorAll("[data-data-group]").forEach((button) => {
    button.addEventListener("click", () => {
      activeDataDrilldown = { type: "group", group: button.dataset.dataGroup, label: button.dataset.dataLabel };
      renderDataDashboard();
    });
  });
  el.dataQualityPanel.querySelectorAll("[data-data-quality]").forEach((button) => {
    button.addEventListener("click", () => {
      activeDataDrilldown = { type: "quality", key: button.dataset.dataQuality };
      renderDataDashboard();
    });
  });
  el.dataDrilldown.querySelectorAll("[data-open-data-client]").forEach((button) => {
    button.addEventListener("click", () => openClientById(button.dataset.openDataClient));
  });
  el.dataDrilldown.querySelectorAll("[data-open-data-regularization]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationDialog(button.dataset.openDataRegularization));
  });
}

function inssDataSummary() {
  const records = filteredDataRecords();
  const reportYear = dataReportYear();
  const trendRecords = filteredDataRecords({ ignorePeriod: true }).filter((record) => dataMonthKey(record.contractClosedDate).startsWith(`${reportYear}-`));
  const documentRecords = records.filter((record) => record.includeDocumentType);
  const summary = {
    totalArea: 0,
    grossEconomyTotal: 0,
    totalWorks: records.length,
    finishedWorks: records.filter((record) => record.finished).length,
    withContractDate: records.filter((record) => Boolean(record.contractClosedDate)).length,
    totalFees: 0,
    ticketFeeTotal: 0,
    ticketContractCount: 0,
    documentTypeTotal: documentRecords.length,
    monthlyWorks: new Map(),
    monthlyContracts: new Map(),
    monthlyFees: new Map(),
    byState: new Map(),
    byDestination: new Map(),
    byDocumentType: new Map(),
    byOrigin: new Map(),
    ticketByOrigin: new Map(),
    ticketByDestination: new Map(),
  };

  records.forEach((record) => {
    summary.totalArea += areaAmount(record.area);
    const feeAmount = currencyAmount(record.feeValue);
    summary.totalFees += feeAmount || 0;

    const grossEconomy = clientGrossEconomy(record);
    if (grossEconomy !== null) summary.grossEconomyTotal += grossEconomy;

    incrementDataMap(summary.monthlyWorks, contractClosedMonthLabel(record), record.id);
    incrementDataMap(summary.byState, record.state || "Sem estado", record.id);
    const destinations = destinationList(record.destination);
    (destinations.length ? destinations : ["Sem destinação"]).forEach((destination) => incrementDataMap(summary.byDestination, destination, record.id));
    if (record.includeDocumentType) incrementDataMap(summary.byDocumentType, documentTypeForClient(record) === "cnpj" ? "PJ" : "PF", record.id);
    incrementDataMap(summary.byOrigin, record.clientOrigin || "Sem origem", record.id);

    if (record.contractClosedDate && feeAmount !== null) {
      summary.ticketFeeTotal += feeAmount;
      summary.ticketContractCount += 1;
      incrementTicketAverageMap(summary.ticketByOrigin, record.clientOrigin || "Sem origem", feeAmount, record.id);
      (destinations.length ? destinations : ["Sem destinação"]).forEach((destination) => {
        incrementTicketAverageMap(summary.ticketByDestination, destination, feeAmount, record.id);
      });
    }
  });

  trendRecords.forEach((record) => {
    if (!record.contractClosedDate) return;
    const monthKey = dataMonthKey(record.contractClosedDate);
    const feeAmount = currencyAmount(record.feeValue);
    incrementMonthlyCountMap(summary.monthlyContracts, monthKey, record.id);
    if (feeAmount !== null) incrementMonthlyAmountMap(summary.monthlyFees, monthKey, feeAmount, record.id);
  });

  return {
    ...summary,
    quality: dataQualityItems(records),
    monthlyWorks: mapToSortedRows(summary.monthlyWorks, "date"),
    monthlyContracts: mapToMonthlyRows(summary.monthlyContracts, "count"),
    monthlyFees: mapToMonthlyRows(summary.monthlyFees, "amount"),
    byState: mapToSortedRows(summary.byState),
    byDestination: mapToSortedRows(summary.byDestination),
    byDocumentType: mapToSortedRows(summary.byDocumentType),
    byOrigin: mapToSortedRows(summary.byOrigin),
    pfCount: documentRecords.filter((record) => documentTypeForClient(record) !== "cnpj").length,
    pjCount: documentRecords.filter((record) => documentTypeForClient(record) === "cnpj").length,
    ticketAverage: summary.ticketContractCount ? summary.ticketFeeTotal / summary.ticketContractCount : null,
    ticketByOrigin: mapToAverageRows(summary.ticketByOrigin),
    ticketByDestination: mapToAverageRows(summary.ticketByDestination),
  };
}

function dataAllRecords() {
  const inssRecords = (Array.isArray(state.clients) ? state.clients : []).map((client) => ({
    ...client,
    sourceType: "client",
    sourceLabel: "INSS de obras",
    serviceType: "inss",
    commercialKey: client.contractId || `inss:${client.id}`,
    destination: client.destination || "",
    state: client.state || "",
    includeDocumentType: true,
    finished: isClientFinished(client),
  }));

  const regularizationRecords = (Array.isArray(state.regularizationClients) ? state.regularizationClients : []).map((process) => ({
    ...process,
    sourceType: "regularization",
    sourceLabel: "Regularização de imóvel",
    serviceType: "regularization",
    commercialKey: process.contractId || `regularization:${process.id}`,
    destination: process.propertyType || "",
    state: process.state || regularizationStateLabel(process),
    area: "",
    inssOriginalValue: "",
    inssReducedValue: "",
    includeDocumentType: true,
    finished: regularizationIsFinished(process),
  }));

  return [...inssRecords, ...regularizationRecords];
}

function dataRecordsForSelectedService() {
  const service = el.dataServiceFilter?.value || "";
  const records = dataAllRecords().filter((record) => !service || record.serviceType === service);
  return dedupeCommercialRecords(records);
}

function dedupeCommercialRecords(records = []) {
  const byContract = new Map();
  records.forEach((record) => {
    const key = record.commercialKey || `${record.sourceType}:${record.id}`;
    const existing = byContract.get(key);
    if (!existing) {
      byContract.set(key, { ...record, serviceTypes: [record.serviceType] });
      return;
    }
    const preferRecord = existing.sourceType !== "client" && record.sourceType === "client";
    const primary = preferRecord ? record : existing;
    const secondary = preferRecord ? existing : record;
    byContract.set(key, {
      ...secondary,
      ...primary,
      serviceTypes: [...new Set([...(existing.serviceTypes || [existing.serviceType]), record.serviceType])],
      canonicalClientId: primary.canonicalClientId || secondary.canonicalClientId || "",
      contractId: primary.contractId || secondary.contractId || "",
    });
  });
  return [...byContract.values()];
}

function filteredDataRecords(options = {}) {
  const ignorePeriod = Boolean(options.ignorePeriod);
  const service = el.dataServiceFilter?.value || "";
  const period = el.dataPeriodFilter.value;
  const workStatus = el.dataWorkStatusFilter.value;
  const stateFilter = el.dataStateFilter.value;
  const destinationFilter = el.dataDestinationFilter.value;
  const documentFilter = el.dataDocumentFilter.value;
  const originFilter = el.dataOriginFilter.value;

  const records = dataAllRecords().filter((record) => !service || record.serviceType === service);
  const filtered = records.filter((record) => {
    const destinations = destinationList(record.destination);
    const destinationLabels = destinations.length ? destinations : ["Sem destinação"];
    const documentLabel = record.includeDocumentType ? (documentTypeForClient(record) === "cnpj" ? "PJ" : "PF") : "";
    const originLabel = record.clientOrigin || "Sem origem";
    const stateLabel = record.state || "Sem estado";
    const finished = record.finished;

    return (
      (ignorePeriod || matchesDataPeriod(record, period)) &&
      (!workStatus || (workStatus === "finished" ? finished : !finished)) &&
      (!stateFilter || stateLabel === stateFilter) &&
      (!destinationFilter || destinationLabels.includes(destinationFilter)) &&
      (!documentFilter || documentLabel === documentFilter) &&
      (!originFilter || originLabel === originFilter)
    );
  });
  return dedupeCommercialRecords(filtered);
}

function filteredDataClients() {
  return filteredDataRecords();
}

function regularizationStateLabel(process = {}) {
  const normalizedState = normalizeSelectValue(String(process.cityState || "").toUpperCase(), brazilianStates());
  if (normalizedState) return normalizedState;
  const value = String(process.cityState || "");
  const match = value.match(/\b(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)\b/i);
  return match ? match[1].toUpperCase() : "";
}

function matchesDataPeriod(client, period) {
  if (!period) return true;
  const monthKey = dataMonthKey(client.contractClosedDate);
  if (!monthKey) return false;
  if (String(period).startsWith("month:")) return monthKey === String(period).slice(6);
  if (String(period).startsWith("year:")) return monthKey.startsWith(`${String(period).slice(5)}-`);
  const now = new Date();
  if (period === "month") return monthKey === currentMonthKey(now);
  if (period === "year") return monthKey.startsWith(`${now.getFullYear()}-`);
  if (period === "last12") {
    const value = String(client.contractClosedDate || "");
    const localDateMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    const date = localDateMatch
      ? new Date(Number(localDateMatch[1]), Number(localDateMatch[2]) - 1, Number(localDateMatch[3]))
      : new Date(value);
    if (Number.isNaN(date.getTime())) return false;
    const start = new Date(now);
    start.setFullYear(start.getFullYear() - 1);
    return date >= start;
  }
  return true;
}

function dataQualityItems(clients) {
  return [
    { key: "contract", label: "Sem fechamento", hint: "Afeta contratos por mês", count: dataQualityClients("contract", clients).length },
    { key: "area", label: "Sem área", hint: "Afeta a metragem total", count: dataQualityClients("area", clients).length },
    { key: "economy", label: "Sem economia", hint: "Afeta a economia bruta", count: dataQualityClients("economy", clients).length },
    { key: "fees", label: "Sem honorários", hint: "Afeta os honorários totais", count: dataQualityClients("fees", clients).length },
    { key: "state", label: "Sem estado", hint: "Afeta obras por estado", count: dataQualityClients("state", clients).length },
    { key: "origin", label: "Sem origem", hint: "Afeta origem dos clientes", count: dataQualityClients("origin", clients).length },
  ];
}

function dataQualityClients(key, clients = filteredDataClients()) {
  return clients.filter((client) => {
    if (key === "contract") return !client.contractClosedDate;
    if (key === "area") return client.sourceType === "client" && !areaAmount(client.area);
    if (key === "economy") return client.sourceType === "client" && (currencyAmount(client.inssOriginalValue) === null || currencyAmount(client.inssReducedValue) === null);
    if (key === "fees") return currencyAmount(client.feeValue) === null;
    if (key === "state") return !client.state;
    if (key === "origin") return !client.clientOrigin;
    return false;
  });
}

function privacyMonthlyCountRows(rows, series) {
  if (!privacyModeEnabled) return rows;
  const currentYear = String(new Date().getFullYear());
  const randomized = rows.map((row) => {
    const future = dataReportYear() === currentYear && row.key > currentMonthKey();
    const count = future ? 0 : privacyVisualInteger(`${series}:${row.key}:count`, 1, 9);
    return { ...row, count, total: count, value: count };
  });
  const max = Math.max(...randomized.map((row) => row.count), 1);
  return randomized.map((row) => ({
    ...row,
    percent: row.count ? Math.max(8, Math.round((row.count / max) * 100)) : 0,
  }));
}

function privacyMonthlyAmountRows(rows, series) {
  if (!privacyModeEnabled) return rows;
  const currentYear = String(new Date().getFullYear());
  return rows.map((row) => {
    const future = dataReportYear() === currentYear && row.key > currentMonthKey();
    const total = future ? 0 : privacyVisualInteger(`${series}:${row.key}:amount`, 6, 34) * 1000;
    return { ...row, total, value: total };
  });
}

function reportMonthlyContractsPanel(data) {
  const rows = privacyMonthlyCountRows(data.monthlyContracts, "data-contracts");
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const contractLabel = total === 1 ? "contrato" : "contratos";
  return `
    <article class="data-panel report-panel report-panel-wide">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">Volume</p>
          <h3>Contratos fechados por mês</h3>
        </div>
        <span>${escapeHtml(`${dataReportYear()} · ${total} ${contractLabel}`)}</span>
      </header>
      <div class="report-month-chart">
        ${rows.map((row) => reportMonthBar(row)).join("")}
      </div>
    </article>
  `;
}

function reportMonthBar(row) {
  const active = row.key === dataActiveReportMonthKey();
  const future = dataReportYear() === String(new Date().getFullYear()) && row.key > currentMonthKey();
  return `
    <button class="report-month-bar ${active ? "is-active" : ""} ${future ? "is-future" : ""}" type="button" data-data-group="monthlyWorks" data-data-label="${escapeAttr(row.label)}" style="--bar-height:${row.percent}%" aria-label="${escapeAttr(`${row.label}: ${row.count} contrato(s)`)}">
      <span>${row.count ? row.count : ""}</span>
      <i aria-hidden="true"></i>
      <small>${escapeHtml(row.shortLabel)}</small>
    </button>
  `;
}

function reportMonthlyFeesPanel(data) {
  const rows = privacyMonthlyAmountRows(data.monthlyFees, "data-fees");
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  return `
    <article class="data-panel report-panel report-panel-wide">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">Financeiro</p>
          <h3>Honorários fechados por mês</h3>
        </div>
        <span>${dataReportYear()} · ${escapeHtml(formatCompactCurrency(total))}</span>
      </header>
      ${reportLineChart(rows)}
    </article>
  `;
}

function reportLineChart(rows) {
  const width = 560;
  const height = 210;
  const pad = { top: 18, right: 18, bottom: 34, left: 44 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  const rawMax = Math.max(...rows.map((row) => row.total), 1000);
  const step = Math.ceil(rawMax / 3 / 1000) * 1000;
  const max = step * 3;
  const currentYear = String(new Date().getFullYear());
  const visibleRows = dataReportYear() === currentYear
    ? rows.slice(0, new Date().getMonth() + 1)
    : rows;
  const points = visibleRows.map((row, index) => {
    const sourceIndex = rows.findIndex((candidate) => candidate.key === row.key);
    const x = pad.left + (rows.length === 1 ? 0 : (sourceIndex / (rows.length - 1)) * plotWidth);
    const y = pad.top + plotHeight - (row.total / max) * plotHeight;
    return { ...row, x, y };
  });
  const path = points.map((point, index) => `${index ? "L" : "M"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  const baseline = pad.top + plotHeight;
  const areaPath = points.length ? `${path} L ${points.at(-1).x.toFixed(1)} ${baseline.toFixed(1)} L ${points[0].x.toFixed(1)} ${baseline.toFixed(1)} Z` : "";
  const ticks = [3, 2, 1, 0].map((level) => {
    const ratio = level / 3;
    const value = step * level;
    const y = pad.top + plotHeight - ratio * plotHeight;
    return { value, y };
  });

  return `
    <div class="report-line-chart">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Honorários fechados por mês">
        ${ticks
          .map(
            (tick) => `
              <line x1="${pad.left}" x2="${width - pad.right}" y1="${tick.y.toFixed(1)}" y2="${tick.y.toFixed(1)}"></line>
              <text x="6" y="${(tick.y + 4).toFixed(1)}">${escapeHtml(formatCompactCurrency(tick.value))}</text>
            `
          )
          .join("")}
        <path class="report-line-area" d="${areaPath}"></path>
        <path class="report-line-path" d="${path}"></path>
        ${points.map((point) => `<circle class="${point.key === dataActiveReportMonthKey() ? "is-active" : ""}" cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="4"></circle>`).join("")}
        ${rows
          .map((point, index) => {
            const x = pad.left + (rows.length === 1 ? 0 : (index / (rows.length - 1)) * plotWidth);
            const active = point.key === dataActiveReportMonthKey();
            const future = dataReportYear() === currentYear && point.key > currentMonthKey();
            return `<text class="month-label ${active ? "is-active" : ""} ${future ? "is-future" : ""}" x="${x.toFixed(1)}" y="${height - 8}">${escapeHtml(point.shortLabel)}</text>`;
          })
          .join("")}
      </svg>
    </div>
  `;
}

function reportHorizontalPanel(groupLabel, title, rows, group, total, options = {}) {
  const visibleRows = rows.slice(0, 6);
  return `
    <article class="data-panel report-panel">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">${escapeHtml(groupLabel)}</p>
          <h3>${escapeHtml(title)}</h3>
        </div>
        ${options.badge === false ? "" : `<span>${escapeHtml(options.badge || dataDisplayPeriodLabel())}</span>`}
      </header>
      <div class="report-horizontal-list">
        ${
          visibleRows.length
            ? visibleRows.map((row, index) => reportHorizontalRow(row, group, total, index)).join("")
            : `<p class="empty-state compact">Nenhum dado cadastrado.</p>`
        }
      </div>
    </article>
  `;
}

function reportHorizontalRow(row, group, total, index) {
  const visualPercent = privacyModeEnabled
    ? privacyVisualPercent(`data-horizontal:${group}:${row.label}`, 18, 94)
    : row.percent;
  return `
    <button class="report-horizontal-row" type="button" data-data-group="${escapeAttr(group)}" data-data-label="${escapeAttr(row.label)}" style="--row-color:${escapeAttr(reportChartColor(index))}">
      <span>${escapeHtml(row.label)}</span>
      <i aria-hidden="true"><b style="width:${visualPercent}%"></b></i>
      <strong>${escapeHtml(reportCountShare(row.count, total))}</strong>
    </button>
  `;
}

function reportDestinationPanel(rows, total) {
  const visibleRows = rows.slice(0, 6);
  return `
    <article class="data-panel report-panel report-destination-panel">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">Perfil da obra</p>
          <h3>Obras por destinação</h3>
        </div>
      </header>
      <div class="report-destination-list">
        ${
          visibleRows.length
            ? visibleRows.map((row) => {
              const visualPercent = privacyModeEnabled
                ? privacyVisualPercent(`data-destination:${row.label}`, 18, 94)
                : row.percent;
              return `
                <button class="report-destination-row" type="button" data-data-group="byDestination" data-data-label="${escapeAttr(row.label)}">
                  <span><b>${escapeHtml(row.label)}</b><strong>${escapeHtml(reportCountShare(row.count, total))}</strong></span>
                  <i aria-hidden="true"><b style="width:${visualPercent}%"></b></i>
                </button>
              `;
            }).join("")
            : `<p class="empty-state compact">Nenhum dado cadastrado.</p>`
        }
      </div>
    </article>
  `;
}

function reportClientProfilePanel(data) {
  const total = privacyModeEnabled
    ? privacyVisualInteger("data-profile:total", 18, 48)
    : data.documentTypeTotal;
  const privatePfPercent = privacyModeEnabled
    ? privacyVisualInteger("data-profile:pf-percent", 36, 68)
    : null;
  const profiles = [
    { label: "Pessoa física", shortLabel: "PF", count: privacyModeEnabled ? Math.round(total * privatePfPercent / 100) : data.pfCount, tone: "pf" },
    { label: "Pessoa jurídica", shortLabel: "PJ", count: privacyModeEnabled ? total - Math.round(total * privatePfPercent / 100) : data.pjCount, tone: "pj" },
  ].map((profile) => ({
    ...profile,
    percent: total ? (profile.count / total) * 100 : 0,
  }));

  return `
    <article class="data-panel report-panel report-profile-panel">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">Perfil do cliente</p>
          <h3>Pessoa física ou jurídica</h3>
        </div>
      </header>
      <div class="report-profile-content">
        <div class="report-profile-bar" aria-label="Distribuição entre pessoa física e jurídica">
          ${profiles.map((profile) => `
            <button
              class="report-profile-segment tone-${profile.tone}"
              type="button"
              data-data-group="byDocumentType"
              data-data-label="${profile.shortLabel}"
              style="width:${profile.percent}%"
              ${profile.count ? "" : "disabled"}
            >
              ${profile.count ? `<span>${profile.shortLabel} · ${profile.percent.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}%</span>` : ""}
            </button>
          `).join("")}
        </div>
        <div class="report-profile-legend">
          ${profiles.map((profile) => `
            <button type="button" data-data-group="byDocumentType" data-data-label="${profile.shortLabel}" ${profile.count ? "" : "disabled"}>
              <span><i class="tone-${profile.tone}" aria-hidden="true"></i>${profile.label}</span>
              <strong>${profile.count} <small>${profile.percent.toLocaleString("pt-BR", { maximumFractionDigits: 0 })}%</small></strong>
            </button>
          `).join("")}
        </div>
      </div>
    </article>
  `;
}

function reportDonutPanel(groupLabel, title, rows, group, total, options = {}) {
  const visibleRows = rows.slice(0, 6).map((row) => ({
    ...row,
    count: privacyModeEnabled
      ? privacyVisualInteger(`data-donut:${group}:${row.label}`, 2, 14)
      : row.count,
  }));
  const chartTotal = visibleRows.reduce((sum, row) => sum + row.count, 0);
  const visualTotal = privacyModeEnabled ? chartTotal : total;
  return `
    <article class="data-panel report-panel">
      <header class="report-panel-header">
        <div>
          <p class="eyebrow">${escapeHtml(groupLabel)}</p>
          <h3>${escapeHtml(title)}</h3>
        </div>
        ${options.badge === false ? "" : `<span>${escapeHtml(options.badge || dataDisplayPeriodLabel())}</span>`}
      </header>
      <div class="report-donut-layout">
        <div class="report-donut" style="--report-donut:${escapeAttr(reportConicGradient(visibleRows))}">
          <div class="report-donut-center">
            <span>Total</span>
            <strong>${visualTotal}</strong>
          </div>
        </div>
        <div class="report-legend">
          ${
            visibleRows.length
              ? visibleRows.map((row, index) => reportLegendRow(row, group, chartTotal || visualTotal, index)).join("")
              : `<p class="empty-state compact">Nenhum dado cadastrado.</p>`
          }
        </div>
      </div>
    </article>
  `;
}

function reportLegendRow(row, group, total, index) {
  return `
    <button class="report-legend-row" type="button" data-data-group="${escapeAttr(group)}" data-data-label="${escapeAttr(row.label)}">
      <i style="background:${escapeAttr(reportChartColor(index))}" aria-hidden="true"></i>
      <span>${escapeHtml(row.label)}</span>
      <strong>${escapeHtml(reportCountShare(row.count, total))}</strong>
    </button>
  `;
}

function renderDataTicketPanels(data) {
  return `
    <section class="data-ticket-section">
      <div class="data-ticket-heading">
        <h3>Ticket médio</h3>
        <i aria-hidden="true"></i>
      </div>
      <p class="data-ticket-description">Calculado com contratos que têm data de fechamento e valor de honorários.</p>
      <div class="data-ticket-grid">
        <article class="data-ticket-card ticket-highlight">
          <h3>Ticket médio de honorários</h3>
          <div>
            <strong>${escapeHtml(calculatedCurrency(data.ticketAverage))}</strong>
            <span>Honorários ÷ contratos fechados</span>
          </div>
        </article>
        ${dataAveragePanel("Por origem", data.ticketByOrigin, "origin")}
        ${dataAveragePanel("Por destinação", data.ticketByDestination, "destination")}
      </div>
    </section>
  `;
}

function dataAveragePanel(title, rows, layout) {
  return `
    <article class="data-ticket-card ticket-layout-${escapeAttr(layout)}">
      <h3>${escapeHtml(title)}</h3>
      <div class="ticket-average-list">
        ${
          rows.length
            ? rows.slice(0, 6).map((row) => dataAverageRow(row, layout)).join("")
            : `<p class="empty-state compact">Nenhum contrato com honorários para calcular.</p>`
        }
      </div>
    </article>
  `;
}

function dataAverageRow(row, layout = "origin") {
  const visualPercent = privacyModeEnabled
    ? privacyVisualPercent(`data-ticket:${layout}:${row.label}`, 18, 94)
    : row.percent;
  if (layout === "destination") {
    return `
      <div class="ticket-average-row ticket-average-stacked">
        <span><b>${escapeHtml(row.label)}</b><strong>${escapeHtml(calculatedCurrency(row.average))}</strong></span>
        <i aria-hidden="true"><b style="width:${visualPercent}%"></b></i>
      </div>
    `;
  }
  return `
    <div class="ticket-average-row">
      <span>${escapeHtml(row.label)}</span>
      <i aria-hidden="true"><b style="width:${visualPercent}%"></b></i>
      <strong>${escapeHtml(calculatedCurrency(row.average))}</strong>
    </div>
  `;
}

function renderDataReportFooter() {
  return `
    <span><i data-lucide="info"></i> Os dados são atualizados automaticamente com base nas informações cadastradas no sistema.</span>
    <span>Última atualização: ${escapeHtml(formatDateTime(new Date().toISOString()))}</span>
  `;
}

function renderDataDrilldown() {
  if (!activeDataDrilldown) {
    el.dataDrilldown.innerHTML = "";
    return;
  }
  const clients = dataClientsForDrilldown(activeDataDrilldown);
  const title = dataDrilldownTitle(activeDataDrilldown);
  el.dataDrilldown.innerHTML = `
    <section class="data-drilldown-card">
      <header>
        <div>
          <p class="eyebrow">Clientes do indicador</p>
          <h3>${escapeHtml(title)}</h3>
        </div>
        <span>${clients.length} card(s)</span>
      </header>
      <div class="data-client-list">
        ${
          clients.length
            ? clients.map(renderDataClientRow).join("")
            : `<p class="empty-state compact">Nenhum card encontrado para esse recorte.</p>`
        }
      </div>
    </section>
  `;
}

function dataClientsForDrilldown(drilldown) {
  const clients = drilldown.type === "group" && drilldown.group === "monthlyWorks"
    ? filteredDataRecords({ ignorePeriod: true }).filter((client) => dataMonthKey(client.contractClosedDate).startsWith(`${dataReportYear()}-`))
    : filteredDataClients();
  if (drilldown.type === "quality") return dataQualityClients(drilldown.key, clients);
  return clients.filter((client) => dataClientMatchesGroup(client, drilldown.group, drilldown.label));
}

function dataClientMatchesGroup(client, group, label) {
  if (group === "monthlyWorks") return contractClosedMonthLabel(client) === label;
  if (group === "byState") return (client.state || "Sem estado") === label;
  if (group === "byDestination") {
    const destinations = destinationList(client.destination);
    return (destinations.length ? destinations : ["Sem destinação"]).includes(label);
  }
  if (group === "byDocumentType") return client.includeDocumentType && (documentTypeForClient(client) === "cnpj" ? "PJ" : "PF") === label;
  if (group === "byOrigin") return (client.clientOrigin || "Sem origem") === label;
  return false;
}

function dataDrilldownTitle(drilldown) {
  if (drilldown.type === "quality") {
    return dataQualityItems(filteredDataClients()).find((item) => item.key === drilldown.key)?.label || "Conferência dos dados";
  }
  return `${dataGroupTitle(drilldown.group)}: ${drilldown.label}`;
}

function dataGroupTitle(group) {
  return {
    monthlyWorks: "Contratos fechados por mês",
    byState: "Obras por estado",
    byDestination: "Obras por destinação",
    byDocumentType: "Pessoa física ou jurídica",
    byOrigin: "Origem dos clientes",
  }[group] || "Dados";
}

function renderDataClientRow(client) {
  const grossEconomy = clientGrossEconomy(client);
  const workLine = [destinationLabel(client), client.state || "Sem estado", client.area || client.sourceLabel || "Sem área"].filter(Boolean).join(" | ");
  return `
    <article class="data-client-row">
      <div>
        <strong>${escapeHtml(client.clientName || "Cliente sem nome")}</strong>
        <small>${escapeHtml(workLine)}</small>
      </div>
      <span>${escapeHtml(grossEconomy === null ? "Economia não informada" : calculatedCurrency(grossEconomy))}</span>
      ${
        client.sourceType === "regularization"
          ? `<button class="small-button" type="button" data-open-data-regularization="${client.id}"><i data-lucide="external-link"></i> Abrir processo</button>`
          : `<button class="small-button" type="button" data-open-data-client="${client.id}"><i data-lucide="external-link"></i> Abrir card</button>`
      }
    </article>
  `;
}

function clientGrossEconomy(client) {
  const original = currencyAmount(client.inssOriginalValue);
  const reduced = currencyAmount(client.inssReducedValue);
  if (original === null || reduced === null) return null;
  return original - reduced;
}

function incrementDataMap(map, key, clientId) {
  const label = key || "Não informado";
  const current = map.get(label) || { count: 0, clientIds: new Set() };
  current.count += 1;
  if (clientId) current.clientIds.add(clientId);
  map.set(label, current);
}

function incrementTicketAverageMap(map, key, amount, clientId) {
  const label = key || "Não informado";
  const current = map.get(label) || { total: 0, count: 0, clientIds: new Set() };
  current.total += amount;
  current.count += 1;
  if (clientId) current.clientIds.add(clientId);
  map.set(label, current);
}

function incrementMonthlyCountMap(map, monthKey, clientId) {
  if (!monthKey) return;
  const current = map.get(monthKey) || { count: 0, total: 0, clientIds: new Set() };
  current.count += 1;
  if (clientId) current.clientIds.add(clientId);
  map.set(monthKey, current);
}

function incrementMonthlyAmountMap(map, monthKey, amount, clientId) {
  if (!monthKey) return;
  const current = map.get(monthKey) || { count: 0, total: 0, clientIds: new Set() };
  current.total += amount;
  current.count += 1;
  if (clientId) current.clientIds.add(clientId);
  map.set(monthKey, current);
}

function mapToSortedRows(map, mode = "count") {
  const values = [...map.entries()].map(([label, data]) => ({
    label,
    count: data.count,
    clientIds: [...data.clientIds],
  }));
  const max = Math.max(...values.map((row) => row.count), 1);
  return values
    .map((row) => ({ ...row, percent: Math.max(8, Math.round((row.count / max) * 100)) }))
    .sort((a, b) => (mode === "date" ? a.label.localeCompare(b.label, "pt-BR") : b.count - a.count || a.label.localeCompare(b.label, "pt-BR")));
}

function mapToAverageRows(map) {
  const values = [...map.entries()].map(([label, data]) => ({
    label,
    total: data.total,
    count: data.count,
    average: data.count ? data.total / data.count : null,
    clientIds: [...data.clientIds],
  }));
  const max = Math.max(...values.map((row) => row.average || 0), 1);
  return values
    .map((row) => ({ ...row, percent: Math.max(8, Math.round(((row.average || 0) / max) * 100)) }))
    .sort((a, b) => (b.average || 0) - (a.average || 0) || a.label.localeCompare(b.label, "pt-BR"));
}

function mapToMonthlyRows(map, mode = "count") {
  const rows = dataReportMonths().map((month) => {
    const data = map.get(month.key) || { count: 0, total: 0, clientIds: new Set() };
    const value = mode === "amount" ? data.total : data.count;
    return {
      ...month,
      count: data.count || 0,
      total: data.total || 0,
      value,
      clientIds: data.clientIds instanceof Set ? [...data.clientIds] : [],
    };
  });
  const max = Math.max(...rows.map((row) => row.value), 1);
  return rows.map((row) => ({ ...row, percent: row.value ? Math.max(6, Math.round((row.value / max) * 100)) : 0 }));
}

function dataMonthKey(dateValue) {
  const value = String(dateValue || "");
  if (/^\d{4}-\d{2}/.test(value)) return value.slice(0, 7);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function dataReportYear() {
  const period = el.dataPeriodFilter?.value || "";
  const selectedYear = String(period).match(/^year:(\d{4})$/)?.[1];
  if (selectedYear) return selectedYear;
  const selectedMonthYear = String(period).match(/^month:(\d{4})-\d{2}$/)?.[1];
  if (selectedMonthYear) return selectedMonthYear;
  return String(new Date().getFullYear());
}

function dataSelectedPeriodLabel() {
  const period = el.dataPeriodFilter?.value || "";
  if (!period) return "Todo período";
  if (period === "month") return "Este mês";
  if (period === "year") return "Este ano";
  if (period === "last12") return "Últimos 12 meses";
  if (/^year:\d{4}$/.test(period)) return `Ano de ${period.slice(5)}`;
  if (/^month:\d{4}-\d{2}$/.test(period)) return dataMonthOptionLabel(period.slice(6));
  return "Período selecionado";
}

function dataDisplayPeriodLabel() {
  const period = el.dataPeriodFilter?.value || "";
  if (period === "month") return dataMonthOptionLabel(currentMonthKey()).replace("/", " ");
  if (period === "year") return String(new Date().getFullYear());
  if (period === "last12") return "Últimos 12 meses";
  if (/^year:\d{4}$/.test(period)) return period.slice(5);
  if (/^month:\d{4}-\d{2}$/.test(period)) return dataMonthOptionLabel(period.slice(6)).replace("/", " ");
  return "Todo período";
}

function dataActiveReportMonthKey() {
  const period = el.dataPeriodFilter?.value || "";
  if (period === "month") return currentMonthKey();
  if (/^month:\d{4}-\d{2}$/.test(period)) return period.slice(6);
  const current = currentMonthKey();
  return current.startsWith(`${dataReportYear()}-`) ? current : "";
}

function dataReportMonths(year = dataReportYear()) {
  const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  return monthNames.map((shortLabel, index) => {
    const month = String(index + 1).padStart(2, "0");
    return {
      key: `${year}-${month}`,
      label: `${month}/${year}`,
      shortLabel,
    };
  });
}

function dataMonthOptionLabel(monthKey) {
  const [year, month] = String(monthKey || "").split("-");
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const index = Number(month) - 1;
  if (!year || index < 0 || index > 11) return monthKey;
  return `${monthNames[index]}/${year}`;
}

function reportChartColor(index) {
  return ["#074d40", "#00a383", "#8a8a8a", "#dfe3e2", "#5b8f82", "#a6cfc5"][index % 6];
}

function reportConicGradient(rows) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  if (!total) return "#eef2f7 0% 100%";
  let start = 0;
  return rows
    .map((row, index) => {
      const end = start + (row.count / total) * 100;
      const stop = `${reportChartColor(index)} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
      start = end;
      return stop;
    })
    .join(", ");
}

function reportCountShare(count, total) {
  const share = total ? (count / total) * 100 : 0;
  return `${count} · ${share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}

function formatCompactCurrency(value) {
  const amount = Number(value) || 0;
  const abs = Math.abs(amount);
  if (abs >= 1000000) return `R$ ${(amount / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  if (abs >= 1000) return `R$ ${(amount / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 0 })} mil`;
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function exportDataDashboardCsv() {
  const clients = filteredDataClients();
  const rows = [
    [
      "Cliente",
      "Título da obra",
      "Data do fechamento (pagamento)",
      "Estado",
      "Destinação",
      "PF/PJ",
      "Área",
      "INSS sem redução",
      "INSS com redução",
      "Economia bruta",
      "Honorários",
      "Origem",
      "Status",
      "Criado em",
    ],
    ...clients.map((client) => [
      client.clientName || "",
      client.workTitle || "",
      client.contractClosedDate ? formatDate(client.contractClosedDate) : "",
      client.state || "",
      client.destination || "",
      client.includeDocumentType ? (documentTypeForClient(client) === "cnpj" ? "PJ" : "PF") : "",
      client.area || "",
      client.inssOriginalValue || "",
      client.inssReducedValue || "",
      clientGrossEconomy(client) === null ? "" : calculatedCurrency(clientGrossEconomy(client)),
      client.feeValue || "",
      client.clientOrigin || "",
      client.sourceType === "regularization"
        ? getRegularizationStatuses(client).map((status) => status.name).join(" | ")
        : getClientStatuses(client).map((status) => status.name).join(" | "),
      formatDateTime(client.createdAt || client.updatedAt),
    ]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(";")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const date = localDateKey();
  link.href = URL.createObjectURL(blob);
  link.download = `dados-inss-obras-${date}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function renderBillsDashboard() {
  if (!el.billsSummary || currentUser?.role !== "admin") return;
  state.companyBills = Array.isArray(state.companyBills) ? state.companyBills.map(normalizeCompanyBill) : [];
  state.companyBillCategories = normalizeBillCategories(state.companyBillCategories, state.companyBills);
  el.billsPrevMonthButton.disabled = !offsetBillMonth(-1);
  el.billsNextMonthButton.disabled = !offsetBillMonth(1);
  if (el.billsPeriodLabel) el.billsPeriodLabel.textContent = `${monthName(activeBillsMonth)} ${activeBillsYear}`;

  const monthBills = currentMonthBills();
  if (activeBillsCategoryFilter && !monthBills.some((bill) => billMatchesCategoryFilter(bill, activeBillsCategoryFilter))) {
    activeBillsCategoryFilter = "";
  }
  const summary = companyBillsSummary(monthBills);
  const filtered = filteredCompanyBills(monthBills);

  renderBillsSummary(summary);
  renderBillsAlert(summary);
  renderBillsFilters(summary);
  renderBillsTable(filtered);
  renderBillsCategoryChart(summary);
  bindBillDashboardActions();
  refreshIcons();
}

function shiftBillsMonth(direction) {
  const next = offsetBillMonth(direction);
  if (!next) return;
  activeBillsYear = next.year;
  activeBillsMonth = next.month;
  renderBillsDashboard();
}

function currentMonthBills() {
  return state.companyBills
    .filter((bill) => bill.year === activeBillsYear && bill.month === activeBillsMonth)
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || "") || a.description.localeCompare(b.description, "pt-BR"));
}

function filteredCompanyBills(bills) {
  const query = normalize(el.billsSearchInput.value);
  return bills.filter((bill) => {
    const status = billEffectiveStatus(bill);
    const statusKey = billStatusKey(status);
    if (activeBillsStatusFilter && statusKey !== activeBillsStatusFilter) return false;
    if (activeBillsCategoryFilter && !billMatchesCategoryFilter(bill, activeBillsCategoryFilter)) return false;
    if (!query) return true;
    const itemSearch = (bill.itensFatura || []).flatMap((item) => [
      item.descricao,
      billCategoryName(item.categoriaId, "Sem categoria"),
      item.valor,
    ]);
    return normalize([
      bill.description,
      bill.isCartao ? "Fatura do cartão" : billCategoryName(bill.categoriaId, "Outros"),
      bill.notes,
      bill.amount,
      status,
      ...itemSearch,
    ].join(" ")).includes(query);
  });
}

function billMatchesCategoryFilter(bill, categoryFilter) {
  if (!categoryFilter) return true;
  if (categoryFilter === BILL_CARD_UNCATEGORIZED_FILTER) {
    return bill.isCartao && billCardUncategorizedAmount(bill) > 0;
  }
  if (!bill.isCartao) return bill.categoriaId === categoryFilter;
  return (bill.itensFatura || []).some((item) => item.categoriaId === categoryFilter);
}

function companyBillsSummary(bills) {
  const summary = {
    total: 0,
    paid: 0,
    pending: 0,
    overdue: 0,
    paidCount: 0,
    pendingCount: 0,
    overdueCount: 0,
    categoryTotals: new Map(),
    cardUncategorized: 0,
    hasCardInvoices: false,
    count: bills.length,
    nextPending: null,
  };

  bills.forEach((bill) => {
    const amount = currencyAmount(bill.amount) || 0;
    const status = billEffectiveStatus(bill);
    summary.total += amount;
    if (status === "Pago") {
      summary.paid += amount;
      summary.paidCount += 1;
    } else if (status === "Vencida") {
      summary.overdue += amount;
      summary.overdueCount += 1;
    } else {
      summary.pending += amount;
      summary.pendingCount += 1;
    }
    if (bill.isCartao) {
      summary.hasCardInvoices = true;
      (bill.itensFatura || []).forEach((item) => {
        if (!item.categoriaId || !billCategoryById(item.categoriaId)) return;
        const itemAmount = currencyAmount(item.valor) || 0;
        summary.categoryTotals.set(item.categoriaId, (summary.categoryTotals.get(item.categoriaId) || 0) + itemAmount);
      });
      summary.cardUncategorized += billCardUncategorizedAmount(bill);
    } else {
      const categoryId = bill.categoriaId || defaultBillCategoryId();
      summary.categoryTotals.set(categoryId, (summary.categoryTotals.get(categoryId) || 0) + amount);
    }
  });

  summary.nextPending = bills
    .filter((bill) => billEffectiveStatus(bill) === "A pagar")
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""))[0] || null;

  return summary;
}

function renderBillsSummary(summary) {
  const paidPercent = summary.total ? (summary.paid / summary.total) * 100 : 0;
  const pendingPercent = summary.total ? (summary.pending / summary.total) * 100 : 0;
  const overduePercent = summary.total ? (summary.overdue / summary.total) * 100 : 0;
  const nextPendingDay = summary.nextPending?.dueDate?.slice(-2)?.replace(/^0/, "") || "";
  const paidHint = summary.paidCount === 1 ? "1 conta quitada" : `${summary.paidCount} contas quitadas`;
  const pendingHint = summary.nextPending
    ? `próxima: ${summary.nextPending.description || "Conta"}${nextPendingDay ? ` · dia ${nextPendingDay}` : ""}`
    : "nenhuma conta pendente";
  const overdueHint = summary.overdueCount === 0
    ? "nenhuma conta vencida"
    : summary.overdueCount === 1 ? "1 conta vencida" : `${summary.overdueCount} contas vencidas`;
  const tiles = [
    { label: "Pago", value: summary.paid, hint: paidHint, tone: "paid", filter: "paid" },
    { label: "A pagar", value: summary.pending, hint: pendingHint, tone: "pending", filter: "pending" },
    { label: "Vencidas", value: summary.overdue, hint: overdueHint, tone: "overdue", filter: "overdue" },
  ];
  el.billsSummary.innerHTML = `
    <section class="bill-summary-card tone-total">
      <div class="bill-summary-top">
        <div class="bill-summary-copy">
          <span>Total do mês</span>
          <strong>${escapeHtml(calculatedCurrency(summary.total))}</strong>
          <small>${summary.count} ${summary.count === 1 ? "conta cadastrada" : "contas cadastradas"}</small>
        </div>
        <b>${escapeHtml(calculatedPercent(paidPercent))} quitado</b>
      </div>
      <div class="bill-summary-composition">
        <div class="bill-summary-progress" aria-label="Composição do total mensal">
          <i class="paid" style="width:${paidPercent}%"></i>
          <i class="pending" style="width:${pendingPercent}%"></i>
          <i class="overdue" style="width:${overduePercent}%"></i>
        </div>
        <div class="bill-summary-legend">
          <span><i class="paid"></i>Pago <b>${escapeHtml(calculatedCurrency(summary.paid))}</b></span>
          <span><i class="pending"></i>A pagar <b>${escapeHtml(calculatedCurrency(summary.pending))}</b></span>
          <span><i class="overdue"></i>Vencidas <b>${escapeHtml(calculatedCurrency(summary.overdue))}</b></span>
        </div>
      </div>
    </section>
    <div class="bill-summary-status-stack">
      ${tiles.map((tile) => `
        <button class="bill-summary-card tone-${tile.tone}" type="button" data-bill-summary-filter="${tile.filter}">
          <span class="bill-summary-status-copy">
            <b>${escapeHtml(tile.label)}</b>
            <small>${escapeHtml(tile.hint)}</small>
          </span>
          ${tile.tone === "overdue" && summary.overdueCount ? `<em>Requer ação</em>` : ""}
          <strong>${escapeHtml(calculatedCurrency(tile.value))}</strong>
        </button>
      `).join("")}
    </div>
  `;
}

function renderBillsAlert(summary) {
  if (!summary.overdueCount) {
    el.billsAlert.hidden = true;
    el.billsAlert.innerHTML = "";
    return;
  }
  el.billsAlert.hidden = false;
  el.billsAlert.innerHTML = `
    <div>
      <i data-lucide="circle-alert"></i>
      <strong>Atenção:</strong>
      <span>há ${summary.overdueCount} conta(s) vencida(s) no valor de ${escapeHtml(calculatedCurrency(summary.overdue))}. Regularize ou registre uma observação.</span>
    </div>
    <button class="link-action" type="button" data-show-overdue-bills>Ver conta vencida <i data-lucide="chevron-right"></i></button>
  `;
}

function renderBillsFilters(summary) {
  const counts = {
    "": summary.count,
    paid: summary.paidCount,
    pending: summary.pendingCount,
    overdue: summary.overdueCount,
  };
  document.querySelectorAll("[data-bill-filter]").forEach((button) => {
    const filter = button.dataset.billFilter || "";
    button.classList.toggle("active", filter === activeBillsStatusFilter);
    button.innerHTML = `${escapeHtml(button.dataset.billLabel || button.textContent.trim())} <span>${counts[filter] || 0}</span>`;
  });
}

function renderBillsTable(bills) {
  el.billsTableBody.innerHTML = bills.length
    ? bills.map(renderBillRow).join("")
    : `<tr><td colspan="6" class="empty-table-cell">Nenhuma conta encontrada para este mês.</td></tr>`;
}

function renderBillRow(bill) {
  const status = billEffectiveStatus(bill);
  const isPaid = status === "Pago";
  const statusLabel = isPaid ? "Paga" : status;
  const dueHint = billDueHint(bill, status);
  const invoiceExpanded = bill.isCartao && expandedBillInvoiceIds.has(bill.id);
  return `
    <tr class="bill-row ${billStatusKey(status)} ${bill.isCartao ? "card-invoice" : ""} ${invoiceExpanded ? "invoice-expanded" : ""}">
      <td class="bill-check-cell">
        <button class="bill-paid-toggle ${isPaid ? "paid" : ""}" type="button" data-toggle-bill-paid="${bill.id}" aria-label="${isPaid ? "Marcar como a pagar" : "Marcar como paga"}">
          ${isPaid ? `<i data-lucide="check"></i>` : ""}
        </button>
      </td>
      <td title="${escapeAttr(bill.notes || "")}">
        <span class="bill-account-title"><strong>${escapeHtml(bill.description || "Conta sem nome")}</strong>${bill.recurring ? `<i data-lucide="refresh-cw" aria-label="Conta recorrente"></i>` : ""}</span>
        <small>${escapeHtml(bill.isCartao ? "Fatura do cartão" : billCategoryName(bill.categoriaId, "Outros"))}</small>
        ${bill.isCartao ? `
          <button class="bill-invoice-toggle ${invoiceExpanded ? "active" : ""}" type="button" data-toggle-bill-invoice="${escapeAttr(bill.id)}" aria-expanded="${invoiceExpanded}">
            <i data-lucide="list"></i>
            ${escapeHtml(billInvoiceToggleLabel(bill))}
            <i data-lucide="chevron-${invoiceExpanded ? "up" : "down"}"></i>
          </button>
        ` : ""}
      </td>
      <td><span class="bill-due-date">${bill.dueDate ? escapeHtml(formatDate(bill.dueDate)) : "Sem vencimento"}</span><small class="bill-due-hint ${billStatusKey(status)}">${escapeHtml(dueHint)}</small></td>
      <td><strong>${escapeHtml(bill.amount || calculatedCurrency(0))}</strong></td>
      <td><span class="bill-status-pill ${billStatusKey(status)}"><i></i>${escapeHtml(statusLabel)}</span></td>
      <td>
        <div class="bill-row-actions">
          ${bill.isCartao ? `<button class="icon-button" type="button" data-toggle-bill-invoice="${escapeAttr(bill.id)}" aria-label="${invoiceExpanded ? "Fechar itens da fatura" : "Lançar itens da fatura"}" aria-expanded="${invoiceExpanded}"><i data-lucide="credit-card"></i></button>` : ""}
          <button class="icon-button" type="button" data-edit-bill="${bill.id}" aria-label="Editar conta"><i data-lucide="pencil"></i></button>
          <button class="icon-button danger-icon" type="button" data-delete-bill="${bill.id}" aria-label="Remover conta"><i data-lucide="trash-2"></i></button>
        </div>
      </td>
    </tr>
    ${invoiceExpanded ? `
      <tr class="bill-invoice-detail-row">
        <td colspan="6">${renderBillInvoicePanel(bill)}</td>
      </tr>
    ` : ""}
  `;
}

function billInvoiceStats(bill) {
  const items = Array.isArray(bill.itensFatura) ? bill.itensFatura : [];
  const invoiceTotal = currencyAmount(bill.amount) || 0;
  const launchedTotal = items.reduce((total, item) => total + (currencyAmount(item.valor) || 0), 0);
  const categorizedTotal = items.reduce((total, item) => (
    item.categoriaId && billCategoryById(item.categoriaId)
      ? total + (currencyAmount(item.valor) || 0)
      : total
  ), 0);
  const uncategorizedCount = items.filter((item) => !item.categoriaId || !billCategoryById(item.categoriaId)).length;
  return { items, invoiceTotal, launchedTotal, categorizedTotal, uncategorizedCount };
}

function billCardUncategorizedAmount(bill) {
  if (!bill.isCartao) return 0;
  const { invoiceTotal, categorizedTotal } = billInvoiceStats(bill);
  return Math.max(0, invoiceTotal - categorizedTotal);
}

function billInvoiceToggleLabel(bill) {
  const { items, uncategorizedCount } = billInvoiceStats(bill);
  if (!items.length) return "Lançar itens da fatura";
  if (uncategorizedCount) {
    return `${items.length} ${items.length === 1 ? "item" : "itens"} · ${uncategorizedCount} sem categoria`;
  }
  return items.length === 1 ? "1 item categorizado" : `${items.length} itens categorizados`;
}

function renderBillInvoicePanel(bill) {
  const stats = billInvoiceStats(bill);
  const filter = billInvoiceFilters.get(bill.id) || "all";
  const visibleItems = filter === "uncategorized"
    ? stats.items.filter((item) => !item.categoriaId || !billCategoryById(item.categoriaId))
    : stats.items;
  const difference = stats.invoiceTotal - stats.launchedTotal;
  const differenceLabel = difference >= 0 ? "Falta lançar" : "Lançado a mais";
  const draftDate = billInvoiceDraftDates.get(bill.id) || bill.dueDate || localDateKey();
  const categories = billCategories();
  const categoryOptions = [
    `<option value="">Sem categoria</option>`,
    ...categories.map((category) => `<option value="${escapeAttr(category.id)}">${escapeHtml(category.nome)}</option>`),
  ].join("");

  return `
    <section class="bill-invoice-panel" data-bill-invoice-panel="${escapeAttr(bill.id)}">
      <header class="bill-invoice-overview">
        <div class="bill-invoice-metrics">
          <span><small>Fatura</small><strong>${escapeHtml(calculatedCurrency(stats.invoiceTotal))}</strong></span>
          <span><small>Lançado</small><strong>${escapeHtml(calculatedCurrency(stats.launchedTotal))}</strong></span>
          <span><small>${differenceLabel}</small><strong>${escapeHtml(calculatedCurrency(Math.abs(difference)))}</strong></span>
        </div>
        <div class="bill-invoice-filters" role="group" aria-label="Filtrar itens da fatura">
          <button class="${filter === "all" ? "active" : ""}" type="button" data-bill-invoice-filter="all" data-bill-id="${escapeAttr(bill.id)}">Todos <span>${stats.items.length}</span></button>
          <button class="${filter === "uncategorized" ? "active" : ""}" type="button" data-bill-invoice-filter="uncategorized" data-bill-id="${escapeAttr(bill.id)}">Sem categoria <span>${stats.uncategorizedCount}</span></button>
        </div>
      </header>
      <div class="bill-invoice-entry-head" aria-hidden="true">
        <span>Data</span><span>Item</span><span>Categoria</span><span>Valor</span><span></span>
      </div>
      <div class="bill-invoice-entry-row">
        <input type="date" value="${escapeAttr(draftDate)}" data-bill-invoice-new="data" data-bill-id="${escapeAttr(bill.id)}" aria-label="Data da compra" />
        <input type="text" maxlength="140" placeholder="O que foi comprado" data-bill-invoice-new="descricao" data-bill-id="${escapeAttr(bill.id)}" aria-label="Item comprado" />
        <select data-bill-invoice-new="categoriaId" data-bill-id="${escapeAttr(bill.id)}" aria-label="Categoria do item">${categoryOptions}</select>
        <label class="bill-invoice-money"><span>R$</span><input type="text" inputmode="decimal" placeholder="0,00" data-bill-invoice-new="valor" data-bill-id="${escapeAttr(bill.id)}" aria-label="Valor do item" /></label>
        <button class="bill-invoice-add" type="button" data-add-bill-invoice-item="${escapeAttr(bill.id)}" aria-label="Adicionar item" disabled><i data-lucide="plus"></i></button>
      </div>
      <div class="bill-invoice-items">
        ${visibleItems.length ? visibleItems.map((item) => renderBillInvoiceItem(bill, item, categories)).join("") : `<p class="bill-invoice-empty">${filter === "uncategorized" ? "Nenhum item sem categoria." : "Nenhum item lançado ainda."}</p>`}
      </div>
      <footer class="bill-invoice-check ${Math.abs(difference) < 0.005 && !stats.uncategorizedCount ? "complete" : ""}">
        ${escapeHtml(billInvoiceCheckMessage(stats))}
      </footer>
    </section>
  `;
}

function renderBillInvoiceItem(bill, item, categories) {
  const category = categories.find((entry) => entry.id === item.categoriaId) || null;
  const isEditing = activeBillInvoiceItemEditKey === billInvoiceItemEditKey(bill.id, item.id);
  const categoryOptions = [
    `<option value="" ${category ? "" : "selected"}>Sem categoria</option>`,
    ...categories.map((entry) => `<option value="${escapeAttr(entry.id)}" ${entry.id === item.categoriaId ? "selected" : ""}>${escapeHtml(entry.nome)}</option>`),
  ].join("");
  return `
    <article class="bill-invoice-item ${category ? "" : "uncategorized"} ${isEditing ? "editing" : ""}" data-bill-invoice-item-row="${escapeAttr(item.id)}">
      <span class="bill-invoice-item-date">${item.data ? escapeHtml(formatShortDate(item.data)) : "—"}</span>
      ${isEditing
        ? `<input class="bill-invoice-item-edit-description" type="text" maxlength="140" value="${escapeAttr(item.descricao || "")}" data-bill-invoice-item-edit="descricao" data-bill-id="${escapeAttr(bill.id)}" data-item-id="${escapeAttr(item.id)}" aria-label="Descrição do gasto" />`
        : `<strong>${escapeHtml(item.descricao || "Item sem descrição")}</strong>`}
      <label class="bill-invoice-category-select" style="--bill-item-color:${category?.cor || "#CFCFCF"}">
        <i></i>
        <select data-bill-invoice-item-category="${escapeAttr(item.id)}" data-bill-id="${escapeAttr(bill.id)}" aria-label="Categoria de ${escapeAttr(item.descricao || "item")}" ${isEditing ? "disabled" : ""}>${categoryOptions}</select>
      </label>
      ${isEditing
        ? `<label class="bill-invoice-item-edit-money"><span>R$</span><input type="text" inputmode="numeric" value="${escapeAttr(currencyInputValue(item.valor || ""))}" data-bill-invoice-item-edit="valor" data-bill-id="${escapeAttr(bill.id)}" data-item-id="${escapeAttr(item.id)}" aria-label="Valor do gasto" /></label>`
        : `<b>${escapeHtml(item.valor || calculatedCurrency(0))}</b>`}
      <span class="bill-invoice-item-actions">
        ${isEditing ? `
          <button class="icon-button bill-invoice-item-save" type="button" data-save-bill-invoice-item="${escapeAttr(item.id)}" data-bill-id="${escapeAttr(bill.id)}" aria-label="Salvar alterações"><i data-lucide="check"></i></button>
          <button class="icon-button" type="button" data-cancel-bill-invoice-item-edit="${escapeAttr(item.id)}" data-bill-id="${escapeAttr(bill.id)}" aria-label="Cancelar edição"><i data-lucide="x"></i></button>
        ` : `
          <button class="icon-button" type="button" data-edit-bill-invoice-item="${escapeAttr(item.id)}" data-bill-id="${escapeAttr(bill.id)}" aria-label="Editar ${escapeAttr(item.descricao || "item")}"><i data-lucide="pencil"></i></button>
          <button class="icon-button" type="button" data-remove-bill-invoice-item="${escapeAttr(item.id)}" data-bill-id="${escapeAttr(bill.id)}" aria-label="Remover ${escapeAttr(item.descricao || "item")}"><i data-lucide="x"></i></button>
        `}
      </span>
    </article>
  `;
}

function billInvoiceItemEditKey(billId, itemId) {
  return `${billId}:${itemId}`;
}

function billInvoiceCheckMessage(stats) {
  const difference = stats.invoiceTotal - stats.launchedTotal;
  if (difference > 0.005) return `Faltam ${calculatedCurrency(difference)} para fechar com o valor da fatura`;
  if (difference < -0.005) return `Itens somam ${calculatedCurrency(Math.abs(difference))} a mais que a fatura`;
  if (stats.uncategorizedCount) {
    return `Valores conferem · ${stats.uncategorizedCount} ${stats.uncategorizedCount === 1 ? "item sem categoria" : "itens sem categoria"}`;
  }
  return "Fatura conferida e toda categorizada";
}

function billDueHint(bill, status) {
  if (status === "Pago") return "paga";
  if (!bill.dueDate) return "sem prazo";
  const dueDate = new Date(`${bill.dueDate}T12:00:00`);
  const today = new Date(`${localDateKey()}T12:00:00`);
  const days = Math.round((dueDate.getTime() - today.getTime()) / 86400000);
  if (days === 0) return "vence hoje";
  if (days > 0) return `vence em ${days} ${days === 1 ? "dia" : "dias"}`;
  const lateDays = Math.abs(days);
  return `${lateDays} ${lateDays === 1 ? "dia" : "dias"} em atraso`;
}

function renderBillsCategoryChart(summary) {
  const rows = [...summary.categoryTotals.entries()]
    .map(([categoryId, amount]) => ({
      id: categoryId,
      name: billCategoryName(categoryId, "Sem categoria"),
      color: billCategoryColor(categoryId),
      amount,
    }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  if (summary.cardUncategorized > 0) {
    rows.push({
      id: BILL_CARD_UNCATEGORIZED_FILTER,
      name: "Cartão · a categorizar",
      color: "#CFCFCF",
      amount: summary.cardUncategorized,
    });
  }
  if (!rows.length) {
    el.billsCategoryChart.innerHTML = `<p class="empty-state compact">Sem valores cadastrados neste mês.</p>`;
    return;
  }

  el.billsCategoryChart.innerHTML = `
    <div class="bill-category-list">
      ${rows.map((row) => renderBillCategoryRow(row, summary.total)).join("")}
    </div>
    <div class="bill-category-total"><span>Total</span><strong>${escapeHtml(calculatedCurrency(summary.total))}</strong></div>
    ${summary.hasCardInvoices ? `<p class="bill-category-note">A fatura do cartão não tem categoria própria: cada item lançado entra na sua categoria. O que ainda não foi categorizado aparece como “Cartão · a categorizar”.</p>` : ""}
  `;
}

function renderBillCategoryRow(row, total) {
  const percent = total ? (row.amount / total) * 100 : 0;
  return `
    <button class="bill-category-row ${row.id === activeBillsCategoryFilter ? "active" : ""}" type="button" data-bill-category-filter="${escapeAttr(row.id)}">
      <span class="bill-category-line">
        <span class="bill-category-name"><i style="background:${row.color}"></i>${escapeHtml(row.name)}</span>
        <span><strong>${escapeHtml(calculatedCurrency(row.amount))}</strong> · ${percent.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span>
      </span>
      <span class="bill-category-track"><i style="width:${Math.min(percent, 100)}%;background:${row.color}"></i></span>
    </button>
  `;
}

function bindBillDashboardActions() {
  el.billsSummary.querySelectorAll("[data-bill-summary-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeBillsStatusFilter = button.dataset.billSummaryFilter || "";
      renderBillsDashboard();
    });
  });
  el.billsCategoryChart.querySelectorAll("[data-bill-category-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.billCategoryFilter || "";
      activeBillsCategoryFilter = category === activeBillsCategoryFilter ? "" : category;
      renderBillsDashboard();
    });
  });
  el.billsTableBody.querySelectorAll("[data-toggle-bill-invoice]").forEach((button) => {
    button.addEventListener("click", () => toggleBillInvoice(button.dataset.toggleBillInvoice));
  });
  el.billsTableBody.querySelectorAll("[data-bill-invoice-new]").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.dataset.billInvoiceNew === "valor") {
        input.value = formatCurrencyDecimalInput(input.value);
      }
      updateBillInvoiceAddState(input.dataset.billId);
    });
    if (input.dataset.billInvoiceNew === "data") {
      input.addEventListener("change", () => billInvoiceDraftDates.set(input.dataset.billId, input.value));
    }
  });
  el.billsTableBody.querySelectorAll("[data-add-bill-invoice-item]").forEach((button) => {
    button.addEventListener("click", () => addBillInvoiceItem(button.dataset.addBillInvoiceItem));
  });
  el.billsTableBody.querySelectorAll("[data-bill-invoice-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      billInvoiceFilters.set(button.dataset.billId, button.dataset.billInvoiceFilter || "all");
      renderBillsDashboard();
    });
  });
  el.billsTableBody.querySelectorAll("[data-bill-invoice-item-category]").forEach((select) => {
    select.addEventListener("change", () => updateBillInvoiceItemCategory(select.dataset.billId, select.dataset.billInvoiceItemCategory, select.value));
  });
  el.billsTableBody.querySelectorAll("[data-bill-invoice-item-edit]").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.dataset.billInvoiceItemEdit === "valor") {
        input.value = formatCurrencyDecimalInput(input.value);
      }
      updateBillInvoiceItemEditState(input.dataset.billId, input.dataset.itemId);
    });
  });
  el.billsTableBody.querySelectorAll("[data-edit-bill-invoice-item]").forEach((button) => {
    button.addEventListener("click", () => startBillInvoiceItemEdit(button.dataset.billId, button.dataset.editBillInvoiceItem));
  });
  el.billsTableBody.querySelectorAll("[data-cancel-bill-invoice-item-edit]").forEach((button) => {
    button.addEventListener("click", () => cancelBillInvoiceItemEdit(button.dataset.billId, button.dataset.cancelBillInvoiceItemEdit));
  });
  el.billsTableBody.querySelectorAll("[data-save-bill-invoice-item]").forEach((button) => {
    button.addEventListener("click", () => saveBillInvoiceItemEdit(button.dataset.billId, button.dataset.saveBillInvoiceItem));
  });
  el.billsTableBody.querySelectorAll("[data-remove-bill-invoice-item]").forEach((button) => {
    button.addEventListener("click", () => removeBillInvoiceItem(button.dataset.billId, button.dataset.removeBillInvoiceItem));
  });
  el.billsTableBody.querySelectorAll("[data-edit-bill]").forEach((button) => {
    button.addEventListener("click", () => openBillDialog(button.dataset.editBill));
  });
  el.billsTableBody.querySelectorAll("[data-toggle-bill-paid]").forEach((button) => {
    button.addEventListener("click", () => toggleBillPaid(button.dataset.toggleBillPaid));
  });
  el.billsTableBody.querySelectorAll("[data-delete-bill]").forEach((button) => {
    button.addEventListener("click", () => deleteBill(button.dataset.deleteBill));
  });
  el.billsAlert.querySelectorAll("[data-show-overdue-bills]").forEach((button) => {
    button.addEventListener("click", () => {
      activeBillsStatusFilter = "overdue";
      renderBillsDashboard();
    });
  });
}

function toggleBillInvoice(billId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  if (!bill?.isCartao) return;
  if (expandedBillInvoiceIds.has(billId)) expandedBillInvoiceIds.delete(billId);
  else expandedBillInvoiceIds.add(billId);
  renderBillsDashboard();
}

function billInvoicePanelElement(billId) {
  return [...el.billsTableBody.querySelectorAll("[data-bill-invoice-panel]")]
    .find((panel) => panel.dataset.billInvoicePanel === billId) || null;
}

function updateBillInvoiceAddState(billId) {
  const panel = billInvoicePanelElement(billId);
  if (!panel) return;
  const description = panel.querySelector('[data-bill-invoice-new="descricao"]')?.value.trim() || "";
  const value = panel.querySelector('[data-bill-invoice-new="valor"]')?.value || "";
  const button = panel.querySelector("[data-add-bill-invoice-item]");
  if (button) button.disabled = !description || !((currencyAmount(value) || 0) > 0);
}

function addBillInvoiceItem(billId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  const panel = billInvoicePanelElement(billId);
  if (!bill?.isCartao || !panel || currentUser?.role !== "admin") return;
  const dateInput = panel.querySelector('[data-bill-invoice-new="data"]');
  const descriptionInput = panel.querySelector('[data-bill-invoice-new="descricao"]');
  const categoryInput = panel.querySelector('[data-bill-invoice-new="categoriaId"]');
  const valueInput = panel.querySelector('[data-bill-invoice-new="valor"]');
  const description = descriptionInput?.value.trim() || "";
  const amount = currencyAmount(valueInput?.value || "") || 0;
  if (!description || amount <= 0) return;
  const date = dateInput?.value || bill.dueDate || localDateKey();
  billInvoiceDraftDates.set(billId, date);
  bill.itensFatura = Array.isArray(bill.itensFatura) ? bill.itensFatura : [];
  bill.itensFatura.push(normalizeBillInvoiceItem({
    id: id(),
    contaId: bill.id,
    data: date,
    descricao: description,
    valor: calculatedCurrency(amount),
    categoriaId: categoryInput?.value || null,
  }, bill.id));
  bill.updatedAt = new Date().toISOString();
  recordActivity("finance", `Lançou item na fatura: ${bill.description}.`, `${description} | ${calculatedCurrency(amount)}`, billActivityOptions(bill));
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function updateBillInvoiceItemCategory(billId, itemId, categoryId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  const item = bill?.itensFatura?.find((entry) => entry.id === itemId);
  if (!bill?.isCartao || !item || currentUser?.role !== "admin") return;
  item.categoriaId = billCategoryById(categoryId)?.id || null;
  bill.updatedAt = new Date().toISOString();
  saveState();
  renderBillsDashboard();
}

function startBillInvoiceItemEdit(billId, itemId) {
  const bill = state.companyBills.find((entry) => entry.id === billId);
  const item = bill?.itensFatura?.find((entry) => entry.id === itemId);
  if (!bill?.isCartao || !item || currentUser?.role !== "admin") return;
  activeBillInvoiceItemEditKey = billInvoiceItemEditKey(billId, itemId);
  renderBillsDashboard();
  window.setTimeout(() => {
    const row = billInvoiceItemRowElement(billId, itemId);
    const input = row?.querySelector('[data-bill-invoice-item-edit="descricao"]');
    input?.focus();
    input?.select();
  }, 0);
}

function cancelBillInvoiceItemEdit(billId, itemId) {
  if (activeBillInvoiceItemEditKey !== billInvoiceItemEditKey(billId, itemId)) return;
  activeBillInvoiceItemEditKey = "";
  renderBillsDashboard();
}

function billInvoiceItemRowElement(billId, itemId) {
  const panel = billInvoicePanelElement(billId);
  return [...(panel?.querySelectorAll("[data-bill-invoice-item-row]") || [])]
    .find((row) => row.dataset.billInvoiceItemRow === itemId) || null;
}

function updateBillInvoiceItemEditState(billId, itemId) {
  const row = billInvoiceItemRowElement(billId, itemId);
  if (!row) return;
  const description = row.querySelector('[data-bill-invoice-item-edit="descricao"]')?.value.trim() || "";
  const amount = currencyAmount(row.querySelector('[data-bill-invoice-item-edit="valor"]')?.value || "") || 0;
  const button = row.querySelector("[data-save-bill-invoice-item]");
  if (button) button.disabled = !description || amount <= 0;
}

function saveBillInvoiceItemEdit(billId, itemId) {
  const bill = state.companyBills.find((entry) => entry.id === billId);
  const item = bill?.itensFatura?.find((entry) => entry.id === itemId);
  const row = billInvoiceItemRowElement(billId, itemId);
  if (!bill?.isCartao || !item || !row || currentUser?.role !== "admin") return;
  const description = row.querySelector('[data-bill-invoice-item-edit="descricao"]')?.value.trim() || "";
  const amount = currencyAmount(row.querySelector('[data-bill-invoice-item-edit="valor"]')?.value || "") || 0;
  if (!description || amount <= 0) return;
  const previousDescription = item.descricao;
  const previousValue = item.valor;
  item.descricao = description;
  item.valor = calculatedCurrency(amount);
  bill.updatedAt = new Date().toISOString();
  activeBillInvoiceItemEditKey = "";
  recordActivity(
    "finance",
    `Atualizou item da fatura: ${bill.description}.`,
    `${previousDescription} (${previousValue}) para ${description} (${item.valor})`,
    billActivityOptions(bill),
  );
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function removeBillInvoiceItem(billId, itemId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  const item = bill?.itensFatura?.find((entry) => entry.id === itemId);
  if (!bill?.isCartao || !item || currentUser?.role !== "admin") return;
  if (activeBillInvoiceItemEditKey === billInvoiceItemEditKey(billId, itemId)) {
    activeBillInvoiceItemEditKey = "";
  }
  bill.itensFatura = bill.itensFatura.filter((entry) => entry.id !== itemId);
  bill.updatedAt = new Date().toISOString();
  recordActivity("finance", `Removeu item da fatura: ${bill.description}.`, item.descricao, billActivityOptions(bill));
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function openBillDialog(billId) {
  if (currentUser?.role !== "admin") return;
  const existing = state.companyBills.find((bill) => bill.id === billId);
  const categories = billCategories();
  const current = normalizeCompanyBill(
    existing || {
      year: activeBillsYear,
      month: activeBillsMonth,
      dueDate: `${activeBillsYear}-${activeBillsMonth}-01`,
      status: "A pagar",
      recurring: true,
    }
  );

  openSimpleDialog(existing ? "Editar conta" : "Adicionar conta", [
    { label: "Conta", name: "description", type: "text", value: current.description },
    {
      label: "Categoria",
      name: "category",
      type: "select",
      value: current.isCartao ? BILL_CARD_INVOICE_OPTION : current.categoriaId || defaultBillCategoryId(),
      options: [
        { value: BILL_CARD_INVOICE_OPTION, label: "Fatura de cartão (sem categoria)" },
        ...categories.map((category) => ({ value: category.id, label: category.nome })),
      ],
    },
    { label: "Valor", name: "amount", type: "money", value: current.amount },
    { label: "Vencimento", name: "dueDate", type: "date", value: current.dueDate },
    { label: "Status", name: "status", type: "select", value: current.status, options: BILL_STATUS_OPTIONS.map((value) => ({ value, label: value })) },
    { label: "Data de pagamento", name: "paidAt", type: "date", value: current.paidAt },
    { label: "Recorrente", name: "recurring", type: "select", value: current.recurring ? "Sim" : "Não", options: [{ value: "Sim", label: "Sim" }, { value: "Não", label: "Não" }] },
    { label: "Observação", name: "notes", type: "textarea", rows: 3, value: current.notes },
  ], async (values) => {
    const description = values.description.trim();
    const amount = formatFlexibleCurrencyValue(values.amount);
    const dueDate = values.dueDate || "";
    if (!description) {
      alert("Informe o nome da conta.");
      return false;
    }
    if (!amount) {
      alert("Informe o valor da conta.");
      return false;
    }
    const due = new Date(`${dueDate}T00:00:00Z`);
    if (!Number.isFinite(due.getTime()) || due.toISOString().slice(0, 10) !== dueDate || due.getUTCFullYear() < BILL_FIRST_YEAR) {
      alert(`Informe um vencimento válido a partir de ${BILL_FIRST_YEAR}.`);
      return false;
    }

    const status = normalizeSelectValue(values.status, BILL_STATUS_OPTIONS) || "A pagar";
    const isCartao = values.category === BILL_CARD_INVOICE_OPTION;
    if (current.isCartao && !isCartao && current.itensFatura.length) {
      const shouldRemoveItems = confirm("Ao deixar de ser fatura de cartão, os itens lançados serão removidos. Deseja continuar?");
      if (!shouldRemoveItems) return false;
    }
    const payload = normalizeCompanyBill({
      ...current,
      description,
      category: "",
      categoriaId: isCartao ? null : billCategoryById(values.category)?.id || defaultBillCategoryId(),
      isCartao,
      itensFatura: isCartao ? current.itensFatura : [],
      amount,
      dueDate,
      year: dueDate.slice(0, 4),
      month: dueDate.slice(5, 7),
      status,
      paidAt: status === "Pago" ? values.paidAt || localDateKey() : "",
      recurring: values.recurring === "Sim",
      notes: values.notes,
      updatedAt: new Date().toISOString(),
    });

    if (existing) {
      Object.assign(existing, payload);
      recordActivity("finance", `Atualizou conta interna: ${payload.description}.`, `${payload.amount} | ${billEffectiveStatus(payload)}`, billActivityOptions(payload));
    } else {
      state.companyBills.unshift(payload);
      recordActivity("finance", `Criou conta interna: ${payload.description}.`, `${payload.amount} | ${billEffectiveStatus(payload)}`, billActivityOptions(payload));
    }
    activeBillsYear = payload.year;
    activeBillsMonth = payload.month;
    saveState();
    renderBillsDashboard();
    renderUpdates();
    return true;
  }, {
    className: "bill-form-dialog",
    subtitle: "Registre despesas, vencimentos e recorrência mensal.",
    saveLabel: "Salvar",
    saveIcon: "save",
  });
}

function openBillCategoriesDialog() {
  if (currentUser?.role !== "admin") return;
  billCategories();
  activeBillCategoryPalette = "";
  newBillCategoryColor = BILL_CATEGORY_THEME_COLORS[4];
  el.newBillCategoryName.value = "";
  renderBillCategoriesManager();
  el.billCategoriesDialog.showModal();
  window.setTimeout(() => el.newBillCategoryName.focus(), 0);
}

function closeBillCategoriesDialog() {
  activeBillCategoryPalette = "";
  if (el.billCategoriesDialog?.open) el.billCategoriesDialog.close();
}

function renderBillCategoriesManager() {
  if (!el.billCategoriesList) return;
  const categories = billCategories();
  el.billCategoriesCount.textContent = `${categories.length} no total`;
  el.newBillCategoryColorButton.style.setProperty("--bill-category-color", newBillCategoryColor);
  el.newBillCategoryColorButton.setAttribute("aria-expanded", String(activeBillCategoryPalette === "new"));
  el.newBillCategoryPalette.hidden = activeBillCategoryPalette !== "new";
  el.newBillCategoryPalette.innerHTML = activeBillCategoryPalette === "new"
    ? billCategoryPaletteMarkup("new", newBillCategoryColor)
    : "";
  el.billCategoriesList.innerHTML = categories.map((category) => {
    const usage = billCategoryUsage(category.id);
    const usageLabel = usage === 0 ? "sem uso" : `${usage} ${usage === 1 ? "lançamento" : "lançamentos"}`;
    const paletteOpen = activeBillCategoryPalette === category.id;
    return `
      <article class="bill-category-manager-row ${paletteOpen ? "palette-open" : ""}">
        <div class="bill-category-manager-main">
          <button class="bill-category-color-button" type="button" data-toggle-bill-category-color="${escapeAttr(category.id)}" aria-label="Alterar cor de ${escapeAttr(category.nome)}" aria-expanded="${paletteOpen}" style="--bill-category-color:${category.cor}"><i></i></button>
          <input class="bill-category-name-input" type="text" value="${escapeAttr(category.nome)}" maxlength="60" data-bill-category-name="${escapeAttr(category.id)}" aria-label="Nome da categoria" />
          <span>${escapeHtml(usageLabel)}</span>
          <button class="icon-button" type="button" data-delete-bill-category="${escapeAttr(category.id)}" ${usage ? "disabled" : ""} aria-label="Excluir ${escapeAttr(category.nome)}" title="${usage ? "Em uso: mude os lançamentos para outra categoria antes de excluir" : `Excluir ${escapeAttr(category.nome)}`}"><i data-lucide="trash-2"></i></button>
        </div>
        ${paletteOpen ? billCategoryPaletteMarkup(category.id, category.cor) : ""}
      </article>
    `;
  }).join("");
  updateNewBillCategoryState();
  refreshIcons();
}

function billCategoryPaletteMarkup(targetId, selectedColor) {
  return `
    <div class="bill-category-swatches" role="group" aria-label="Cores do tema">
      ${BILL_CATEGORY_THEME_COLORS.map((color) => `
        <button class="${color.toUpperCase() === selectedColor.toUpperCase() ? "active" : ""}" type="button" data-bill-category-color="${color}" data-category-target="${escapeAttr(targetId)}" aria-label="Usar cor ${color}" style="--swatch:${color}"><i></i></button>
      `).join("")}
    </div>
    <label class="bill-category-custom-color">Outra cor <input type="color" value="${escapeAttr(selectedColor)}" data-bill-custom-color="${escapeAttr(targetId)}" /></label>
  `;
}

function toggleBillCategoryPalette(targetId) {
  activeBillCategoryPalette = activeBillCategoryPalette === targetId ? "" : targetId;
  renderBillCategoriesManager();
}

function updateNewBillCategoryState() {
  if (!el.newBillCategoryName || !el.createBillCategoryButton) return;
  const name = el.newBillCategoryName.value.trim();
  const duplicate = name && billCategories().some((category) => normalize(category.nome) === normalize(name));
  el.createBillCategoryButton.disabled = !name || duplicate;
  el.newBillCategoryError.hidden = !duplicate;
}

function createBillCategory() {
  const name = el.newBillCategoryName.value.trim();
  const duplicate = billCategories().some((category) => normalize(category.nome) === normalize(name));
  if (!name || duplicate) {
    updateNewBillCategoryState();
    return;
  }
  state.companyBillCategories.push({ id: `bill-category-${id()}`, nome: name, cor: newBillCategoryColor });
  el.newBillCategoryName.value = "";
  activeBillCategoryPalette = "";
  saveState();
  renderBillCategoriesManager();
  renderBillsDashboard();
}

function handleBillCategoryPaletteClick(event) {
  const button = event.target.closest("[data-bill-category-color]");
  if (!button) return;
  applyBillCategoryColor(button.dataset.categoryTarget, button.dataset.billCategoryColor);
}

function handleBillCategoryCustomColor(event) {
  const input = event.target.closest("[data-bill-custom-color]");
  if (!input) return;
  applyBillCategoryColor(input.dataset.billCustomColor, input.value);
}

function applyBillCategoryColor(targetId, color) {
  const normalizedColor = normalizeBillCategoryColor(color, newBillCategoryColor);
  if (targetId === "new") {
    newBillCategoryColor = normalizedColor;
  } else {
    const category = billCategoryById(targetId);
    if (!category) return;
    category.cor = normalizedColor;
    saveState();
    renderBillsDashboard();
  }
  renderBillCategoriesManager();
}

function handleBillCategoryListClick(event) {
  const colorButton = event.target.closest("[data-toggle-bill-category-color]");
  if (colorButton) {
    toggleBillCategoryPalette(colorButton.dataset.toggleBillCategoryColor);
    return;
  }
  const paletteButton = event.target.closest("[data-bill-category-color]");
  if (paletteButton) {
    applyBillCategoryColor(paletteButton.dataset.categoryTarget, paletteButton.dataset.billCategoryColor);
    return;
  }
  const deleteButton = event.target.closest("[data-delete-bill-category]");
  if (!deleteButton || deleteButton.disabled) return;
  const categoryId = deleteButton.dataset.deleteBillCategory;
  const category = billCategoryById(categoryId);
  if (!category || billCategoryUsage(categoryId)) return;
  state.companyBillCategories = billCategories().filter((entry) => entry.id !== categoryId);
  if (activeBillsCategoryFilter === categoryId) activeBillsCategoryFilter = "";
  activeBillCategoryPalette = "";
  saveState();
  renderBillCategoriesManager();
  renderBillsDashboard();
}

function handleBillCategoryListChange(event) {
  const colorInput = event.target.closest("[data-bill-custom-color]");
  if (colorInput) {
    applyBillCategoryColor(colorInput.dataset.billCustomColor, colorInput.value);
    return;
  }
  const nameInput = event.target.closest("[data-bill-category-name]");
  if (!nameInput) return;
  const categories = billCategories();
  const category = categories.find((entry) => entry.id === nameInput.dataset.billCategoryName) || null;
  const nextName = nameInput.value.trim();
  const duplicate = categories.some((entry) => entry.id !== category?.id && normalize(entry.nome) === normalize(nextName));
  if (!category || !nextName || duplicate) {
    alert(duplicate ? "Já existe uma categoria com esse nome." : "Informe o nome da categoria.");
    renderBillCategoriesManager();
    return;
  }
  category.nome = nextName;
  saveState();
  renderBillCategoriesManager();
  renderBillsDashboard();
}

function billCategoryUsage(categoryId) {
  return state.companyBills.reduce((count, bill) => {
    const billUsage = !bill.isCartao && bill.categoriaId === categoryId ? 1 : 0;
    const itemUsage = (bill.itensFatura || []).filter((item) => item.categoriaId === categoryId).length;
    return count + billUsage + itemUsage;
  }, 0);
}

function toggleBillPaid(billId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  if (!bill || currentUser?.role !== "admin") return;
  const nextPaid = bill.status !== "Pago";
  bill.status = nextPaid ? "Pago" : "A pagar";
  bill.paidAt = nextPaid ? localDateKey() : "";
  bill.updatedAt = new Date().toISOString();
  recordActivity("finance", `${nextPaid ? "Marcou como paga" : "Reabriu"} conta interna: ${bill.description}.`, bill.amount, billActivityOptions(bill));
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function deleteBill(billId) {
  const bill = state.companyBills.find((item) => item.id === billId);
  if (!bill || currentUser?.role !== "admin") return;
  if (!confirm(`Remover a conta "${bill.description}"?`)) return;
  state.companyBills = state.companyBills.filter((item) => item.id !== billId);
  recordActivity("finance", `Removeu conta interna: ${bill.description}.`, bill.amount, {
    visibility: "admin",
    companyBillId: bill.id,
  });
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function copyPreviousMonthBills() {
  if (currentUser?.role !== "admin") return;
  const previous = offsetBillMonth(-1);
  if (!previous) {
    alert("Não há mês anterior dentro deste controle.");
    return;
  }

  const sourceBills = state.companyBills.filter((bill) => bill.year === previous.year && bill.month === previous.month);
  if (!sourceBills.length) {
    alert("Não há contas no mês anterior para copiar.");
    return;
  }

  const currentBills = currentMonthBills();
  if (currentBills.length && !confirm("Este mês já tem contas cadastradas. Deseja copiar mesmo assim?")) return;

  const existingKeys = new Set(currentBills.map((bill) => billDuplicateKey(bill)));
  const copies = sourceBills
    .map((bill) => {
      const dueDate = shiftBillDueDate(bill.dueDate, activeBillsYear, activeBillsMonth);
      const copyId = id();
      return normalizeCompanyBill({
        ...bill,
        id: copyId,
        year: activeBillsYear,
        month: activeBillsMonth,
        dueDate,
        status: "A pagar",
        paidAt: "",
        itensFatura: copyCategorizedBillInvoiceItems(bill, copyId, dueDate),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    })
    .filter((bill) => !existingKeys.has(billDuplicateKey(bill)));

  if (!copies.length) {
    alert("As contas do mês anterior já parecem estar copiadas para este mês.");
    return;
  }

  state.companyBills.unshift(...copies);
  const copiedInvoiceItems = copies.reduce((total, bill) => total + (bill.itensFatura?.length || 0), 0);
  const itemDetail = copiedInvoiceItems
    ? ` ${copiedInvoiceItems} item(ns) categorizado(s) do cartão incluído(s).`
    : "";
  recordActivity("finance", `Copiou contas internas para ${monthName(activeBillsMonth)}/${activeBillsYear}.`, `${copies.length} conta(s) copiadas.${itemDetail}`, { visibility: "admin" });
  saveState();
  renderBillsDashboard();
  renderUpdates();
}

function copyCategorizedBillInvoiceItems(bill, copyBillId, copiedDueDate) {
  if (!bill?.isCartao) return [];
  return (bill.itensFatura || [])
    .filter((item) => item.categoriaId && billCategoryById(item.categoriaId))
    .map((item) => normalizeBillInvoiceItem({
      ...item,
      id: id(),
      contaId: copyBillId,
      data: item.data
        ? shiftBillDueDate(item.data, activeBillsYear, activeBillsMonth)
        : copiedDueDate,
    }, copyBillId));
}

function exportBillsCsv() {
  const bills = filteredCompanyBills(currentMonthBills());
  const rows = [
    ["Conta", "Categoria", "Vencimento", "Valor", "Status", "Recorrente", "Data de pagamento", "Observação"],
    ...bills.map((bill) => [
      bill.description,
      bill.isCartao ? "Fatura do cartão" : billCategoryName(bill.categoriaId, "Outros"),
      bill.dueDate ? formatDate(bill.dueDate) : "",
      bill.amount,
      billEffectiveStatus(bill),
      bill.recurring ? "Sim" : "Não",
      bill.paidAt ? formatDate(bill.paidAt) : "",
      bill.notes,
    ]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(";")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `contas-${activeBillsYear}-${activeBillsMonth}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function billEffectiveStatus(bill) {
  if (bill.status === "Pago") return "Pago";
  if (bill.dueDate && bill.dueDate < localDateKey()) return "Vencida";
  return "A pagar";
}

function billStatusKey(status) {
  return {
    Pago: "paid",
    "A pagar": "pending",
    Vencida: "overdue",
  }[status] || "pending";
}

function offsetBillMonth(direction) {
  const date = new Date(Number(activeBillsYear), Number(activeBillsMonth) - 1 + direction, 1);
  const year = date.getFullYear();
  if (year < BILL_FIRST_YEAR || year > 9999) return null;
  return { year: String(year), month: String(date.getMonth() + 1).padStart(2, "0") };
}

function shiftBillDueDate(dueDate, year, month) {
  const originalDay = Number((dueDate || "").slice(8, 10)) || 1;
  const lastDay = new Date(Number(year), Number(month), 0).getDate();
  const day = Math.min(originalDay, lastDay);
  return `${year}-${month}-${String(day).padStart(2, "0")}`;
}

function billDuplicateKey(bill) {
  const dueDay = (bill.dueDate || "").slice(8, 10);
  const categoryKey = bill.isCartao ? BILL_CARD_INVOICE_OPTION : bill.categoriaId;
  return normalize([bill.description, categoryKey, bill.amount, dueDay].join("|"));
}

function monthName(month) {
  return {
    "01": "Janeiro",
    "02": "Fevereiro",
    "03": "Março",
    "04": "Abril",
    "05": "Maio",
    "06": "Junho",
    "07": "Julho",
    "08": "Agosto",
    "09": "Setembro",
    "10": "Outubro",
    "11": "Novembro",
    "12": "Dezembro",
  }[month] || month;
}

function renderGoalsDashboard() {
  if (!el.goalsSummary) return;
  state.goals = normalizeGoalSettings(state.goals);
  activeGoalsYear = activeGoalsYear || "2026";

  const data = companyGoalsData(activeGoalsYear);
  const settings = goalNumericSettings();
  if (!activeGoalsMonth || !activeGoalsMonth.startsWith(activeGoalsYear)) {
    const current = currentMonthKey();
    activeGoalsMonth = current.startsWith(activeGoalsYear) ? current : `${activeGoalsYear}-01`;
  }
  if (!data.months.some((month) => month.key === activeGoalsMonth)) {
    activeGoalsMonth = data.months[0]?.key || `${activeGoalsYear}-01`;
  }

  const annualTarget = settings.target * 12;
  const annualStretch = settings.stretch * 12;
  const month = data.months.find((item) => item.key === activeGoalsMonth) || data.months[0];

  syncGoalSelectors(data);
  el.goalsSummary.innerHTML = renderGoalsOverview(data, month, settings);
  el.goalsMonthlyGrid.innerHTML = renderGoalsAnnualPanel(data, settings, annualTarget, annualStretch);
  if (el.goalsPerformancePanel) el.goalsPerformancePanel.innerHTML = renderGoalsMonthlyPerformance(data, settings);
  renderGoalContracts(data);
  renderGoalMissingData(data.missingRegularization);
  bindGoalActions();
  refreshIcons();
}

function syncGoalSelectors(data) {
  el.goalsYearSelect.value = activeGoalsYear;
  el.goalsMonthSelect.innerHTML = data.months
    .map((month) => `<option value="${month.key}">${escapeHtml(month.label)}</option>`)
    .join("");
  el.goalsMonthSelect.value = activeGoalsMonth;
  const month = data.months.find((item) => item.key === activeGoalsMonth) || data.months[0];
  if (el.goalsPeriodLabel) el.goalsPeriodLabel.textContent = `${month?.label || "Mês"} ${activeGoalsYear}`;
}

function shiftGoalMonth(direction) {
  const [year, month] = String(activeGoalsMonth || `${activeGoalsYear}-01`).split("-").map(Number);
  const nextDate = new Date(year, month - 1 + direction, 1);
  const nextYear = String(nextDate.getFullYear());
  const availableYears = [...el.goalsYearSelect.options].map((option) => option.value);
  if (!availableYears.includes(nextYear)) return;
  activeGoalsYear = nextYear;
  activeGoalsMonth = `${nextYear}-${String(nextDate.getMonth() + 1).padStart(2, "0")}`;
  renderGoalsDashboard();
}

function goalPercent(total, target) {
  if (!target) return 0;
  return Math.max(0, (Number(total) || 0) / target * 100);
}

function goalPercentLabel(total, target) {
  return calculatedPercent(goalPercent(total, target));
}

function goalsYearProgress(year) {
  const numericYear = Number(year);
  const now = new Date();
  const currentYear = now.getFullYear();
  const elapsedMonths = numericYear < currentYear ? 12 : numericYear > currentYear ? 0 : now.getMonth() + 1;
  return {
    elapsedMonths,
    percent: Math.round((elapsedMonths / 12) * 100),
  };
}

function goalWholeCurrency(value) {
  return (Number(value) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function privacyGoalProgress(variant, minimum = 28, maximum = 86) {
  const period = variant === "monthly" ? activeGoalsMonth : activeGoalsYear;
  return privacyVisualInteger(`goals:${variant}:${period}:progress`, minimum, maximum);
}

function renderGoalThresholdRail(total, floor, target, stretch, variant = "monthly", pace = null) {
  const scale = Math.max(Number(stretch) || 0, 1);
  const fill = privacyModeEnabled
    ? privacyGoalProgress(variant)
    : Math.min(100, goalPercent(total, scale));
  const privateFloorPosition = privacyVisualPercent(`goals:${variant}:${activeGoalsYear}:floor-position`, 42, 56);
  const privateTargetPosition = privacyVisualPercent(`goals:${variant}:${activeGoalsYear}:target-position`, 68, 82);
  const tiers = [
    { label: "Piso", amount: floor },
    { label: "Meta", amount: target },
    { label: "Supermeta", amount: stretch },
  ].map((tier, index) => {
    const position = privacyModeEnabled
      ? [privateFloorPosition, privateTargetPosition, 100][index]
      : Math.min(100, goalPercent(tier.amount, scale));
    return {
      ...tier,
      position,
      reached: privacyModeEnabled ? fill >= position : total >= tier.amount,
    };
  });
  const floorSegment = tiers[0].position;
  const targetSegment = Math.max(0, tiers[1].position - tiers[0].position);
  const stretchSegment = Math.max(0, 100 - tiers[1].position);
  const pacePosition = pace === null
    ? null
    : privacyModeEnabled
      ? privacyVisualPercent(`goals:${variant}:${activeGoalsYear}:pace`, 30, 84)
      : Math.min(100, goalPercent(pace, scale));
  return `
    <div class="goal-threshold-rail ${variant}">
      <div class="goal-threshold-track" style="--goal-threshold-fill:${fill}%">
        <span class="goal-threshold-fill"></span>
        ${pacePosition === null ? "" : `<i class="goal-pace-marker" style="left:${pacePosition}%" title="${privacyModeEnabled ? "Posição ilustrativa no modo de privacidade" : "Ritmo esperado para a meta"}"></i>`}
        ${tiers
          .map(
            (tier) => `
              <i class="goal-threshold-marker ${tier.reached ? "reached" : ""}" style="left:${tier.position}%" title="${escapeAttr(privacyModeEnabled ? "Posição ilustrativa no modo de privacidade" : `${tier.label}: ${goalWholeCurrency(tier.amount)}. ${tier.reached ? "Alcançado" : `Faltam ${goalWholeCurrency(Math.max(tier.amount - total, 0))}`}`)}"></i>
            `
          )
          .join("")}
      </div>
      <div class="goal-threshold-labels" style="--goal-floor-segment:${floorSegment}%;--goal-target-segment:${targetSegment}%;--goal-stretch-segment:${stretchSegment}%">
        ${tiers
          .map(
            (tier) => `
              <div class="goal-threshold-label ${tier.reached ? "reached" : "pending"}">
                <span><i></i>${escapeHtml(tier.label)}</span>
                <strong>${escapeHtml(goalWholeCurrency(tier.amount))}</strong>
                <small>${escapeHtml(tier.reached ? `Alcançado · ${goalPercentLabel(total, tier.amount)}` : `Faltam ${goalWholeCurrency(Math.max(tier.amount - total, 0))}`)}</small>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderGoalsOverview(data, month, settings) {
  const monthTotal = month?.total || 0;
  const monthContracts = month?.contracts || [];
  const targetPercent = privacyModeEnabled
    ? privacyGoalProgress("monthly")
    : Math.min(100, Math.round(goalPercent(monthTotal, settings.target)));
  const remainingTarget = Math.max(settings.target - monthTotal, 0);
  const monthTicket = monthContracts.length ? monthTotal / monthContracts.length : 0;
  const feedback = monthTotal >= settings.stretch
    ? "Supermeta batida"
    : monthTotal >= settings.target
      ? `Meta batida · faltam ${calculatedCurrency(settings.stretch - monthTotal)} para a supermeta`
      : `Faltam ${calculatedCurrency(remainingTarget)} para a meta`;
  const gapLabel = remainingTarget ? "Falta para a meta" : "Acima da meta";
  const gapValue = remainingTarget || Math.max(monthTotal - settings.target, 0);

  return `
    <section class="goals-overview-card">
      <div class="goal-month-hero">
        <div class="goal-hero-content">
          <div class="goal-ring" style="--goal-ring:${targetPercent}%">
            <div class="goal-ring-content">
              <strong>${targetPercent}%</strong>
              <span>da meta</span>
            </div>
          </div>
          <div class="goal-main-value">
            <p class="goals-card-kicker">Meta mensal · ${escapeHtml(month?.label || "Mês")}</p>
            <strong>${escapeHtml(calculatedCurrency(monthTotal))}</strong>
            <span>de ${escapeHtml(calculatedCurrency(settings.target))}</span>
            <p class="goal-feedback"><i></i>${escapeHtml(feedback)}</p>
          </div>
        </div>
      </div>
      <div class="goal-overview-side">
        <div class="goal-overview-metrics">
          ${renderGoalMetric("Clientes pagos", monthContracts.length)}
          ${renderGoalMetric("Ticket médio", calculatedCurrency(monthTicket))}
          ${renderGoalMetric(gapLabel, calculatedCurrency(gapValue))}
        </div>
        ${renderGoalThresholdRail(monthTotal, settings.floor, settings.target, settings.stretch)}
      </div>
    </section>
  `;
}

function renderGoalMetric(label, value) {
  return `
    <article class="goal-overview-metric">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(String(value))}</strong>
    </article>
  `;
}

function renderGoalsAnnualPanel(data, settings, annualTarget, annualStretch) {
  const annualFloor = settings.floor * 12;
  const yearProgress = goalsYearProgress(activeGoalsYear);
  const remainingMonths = Math.max(12 - yearProgress.elapsedMonths, 0);
  const projection = yearProgress.elapsedMonths ? (data.total / yearProgress.elapsedMonths) * 12 : 0;
  const neededPerMonth = remainingMonths ? Math.max(annualTarget - data.total, 0) / remainingMonths : 0;
  const expectedPace = annualTarget * (yearProgress.elapsedMonths / 12);
  const paceDifference = data.total - expectedPace;
  const paceMonth = yearProgress.elapsedMonths
    ? goalMonthName(`${activeGoalsYear}-${String(yearProgress.elapsedMonths).padStart(2, "0")}`).toLowerCase()
    : "o início do ano";
  const paceText = paceDifference >= 0
    ? `Ritmo esperado até ${paceMonth}: ${goalWholeCurrency(expectedPace)} · você está ${goalWholeCurrency(paceDifference)} acima`
    : `Ritmo esperado até ${paceMonth}: ${goalWholeCurrency(expectedPace)} · faltam ${goalWholeCurrency(Math.abs(paceDifference))} para entrar no ritmo`;
  return `
    <section class="goal-annual-panel">
      <div class="goal-annual-header">
        <div class="goal-annual-main">
          <p class="goals-card-kicker">Meta anual · ${escapeHtml(activeGoalsYear)}</p>
          <div class="goal-annual-total">
            <strong>${escapeHtml(calculatedCurrency(data.total))}</strong>
            <span>de ${escapeHtml(calculatedCurrency(annualTarget))} · ${escapeHtml(goalPercentLabel(data.total, annualTarget))} da meta anual</span>
          </div>
        </div>
        <div class="goal-annual-insights">
          <article class="goal-year-progress">
            <span>Ano concluído</span>
            <strong>${yearProgress.percent}% <small>${yearProgress.elapsedMonths} de 12 meses</small></strong>
          </article>
          <article class="goal-annual-insight">
            <span>Projeção no ritmo atual</span>
            <strong>${escapeHtml(goalWholeCurrency(projection))}</strong>
          </article>
          <article class="goal-annual-insight needed">
            <span>Necessário por mês restante</span>
            <strong>${escapeHtml(goalWholeCurrency(neededPerMonth))}</strong>
          </article>
        </div>
      </div>
      ${renderGoalThresholdRail(data.total, annualFloor, annualTarget, annualStretch, "annual", expectedPace)}
      <p class="goal-pace-message"><i></i>${escapeHtml(paceText)}</p>
    </section>
  `;
}

function renderGoalsMonthlyPerformance(data, settings) {
  const maxTotal = Math.max(settings.stretch, ...data.months.map((month) => month.total), 1) * 1.08;
  const now = new Date();
  const numericYear = Number(activeGoalsYear);
  const targetPosition = privacyModeEnabled
    ? privacyVisualPercent(`goals:performance:${activeGoalsYear}:target`, 62, 74)
    : Math.min(100, goalPercent(settings.target, maxTotal));
  const floorPosition = privacyModeEnabled
    ? privacyVisualPercent(`goals:performance:${activeGoalsYear}:floor`, 34, 48)
    : Math.min(100, goalPercent(settings.floor, maxTotal));
  const bars = data.months.map((month, index) => {
    const future = numericYear > now.getFullYear() || (numericYear === now.getFullYear() && index > now.getMonth());
    const height = privacyModeEnabled && !future
      ? privacyVisualPercent(`goals:performance:${month.key}:height`, 12, 92)
      : month.total
        ? Math.max(2, Math.min(100, goalPercent(month.total, maxTotal)))
        : 0;
    const tone = future
      ? "future"
      : privacyModeEnabled
        ? height >= targetPosition ? "met" : height >= floorPosition ? "floor" : "below"
        : month.total >= settings.target ? "met" : month.total >= settings.floor ? "floor" : "below";
    return {
      ...month,
      future,
      tone,
      height,
    };
  });
  return `
    <section class="goal-performance-panel">
      <div class="goal-performance-header">
        <div>
          <p class="goals-card-kicker">Desempenho mensal · ${escapeHtml(activeGoalsYear)}</p>
          <h3>Receita por mês</h3>
        </div>
        <div class="goal-chart-legend" aria-label="Legenda do gráfico">
          <span><i class="met"></i>Meta batida</span>
          <span><i class="floor"></i>Acima do piso</span>
          <span><i class="below"></i>Abaixo do piso</span>
        </div>
      </div>
      <div class="goal-chart-plot">
        <div class="goal-chart-line target" style="bottom:${targetPosition}%"><span>Meta</span></div>
        <div class="goal-chart-line floor" style="bottom:${floorPosition}%"><span>Piso</span></div>
        <div class="goal-chart-columns">
          ${bars
            .map(
              (month) => `
                <button class="goal-month-bar-button ${month.key === activeGoalsMonth ? "active" : ""} ${month.tone}" type="button" data-goal-month="${month.key}" aria-label="${escapeHtml(privacyModeEnabled ? `${month.label}: valor ilustrativo` : `${month.label}: ${calculatedCurrency(month.total)}`)}">
                  <strong>${month.future ? "" : escapeHtml(formatCompactCurrency(month.total))}</strong>
                  <i class="goal-month-bar" style="--bar-height:${month.height}%"></i>
                </button>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="goal-chart-months">
        ${bars.map((month) => `<span class="${month.key === activeGoalsMonth ? "active" : ""}">${escapeHtml(month.label.slice(0, 3))}</span>`).join("")}
      </div>
      <p class="goal-panel-hint">Clique em um mês para ver os contratos pagos.</p>
    </section>
  `;
}

function renderGoalContracts(data) {
  const month = data.months.find((item) => item.key === activeGoalsMonth) || data.months[0];
  if (!month) return;
  el.goalsContractsTitle.textContent = month.label;
  const rows = month.contracts.length
    ? month.contracts
        .map((contract) => {
          const [, contractMonth, contractDay] = String(contract.contractClosedDate || "").split("-");
          const status = contract.financeStatus || "Em andamento";
          const isPaid = normalize(status) === "pago";
          return `
            <article class="goal-contract-row">
              <div class="goal-contract-copy">
                <strong>${escapeHtml(contract.clientName || "Cliente sem nome")}</strong>
                <span>${escapeHtml([contract.source, contractDay && contractMonth ? `${contractDay}/${contractMonth}` : "", contract.origin].filter(Boolean).join(" · "))}</span>
              </div>
              <div class="goal-contract-value">
                <strong>${escapeHtml(calculatedCurrency(contract.amount))}</strong>
                <span class="goal-contract-status ${isPaid ? "paid" : ""}">${escapeHtml(status)}</span>
              </div>
              ${
                contract.sourceType === "client"
                  ? `<button class="icon-button goal-contract-open" type="button" data-open-goal-client="${contract.id}" aria-label="Abrir card de ${escapeHtml(contract.clientName || "cliente")}"><i data-lucide="chevron-right"></i></button>`
                  : `<button class="icon-button goal-contract-open" type="button" data-edit-regularization="${contract.id}" aria-label="Abrir cadastro de ${escapeHtml(contract.clientName || "cliente")}"><i data-lucide="chevron-right"></i></button>`
              }
            </article>
          `;
        })
        .join("")
    : `<p class="empty-state compact">Nenhum contrato pago neste mês.</p>`;
  el.goalsContractsList.innerHTML = `
    <div class="goal-contract-items">${rows}</div>
    <footer class="goal-contract-total"><span>Total em ${escapeHtml(month.label)}</span><strong>${escapeHtml(calculatedCurrency(month.total))}</strong></footer>
  `;
}

function renderGoalMissingData(items) {
  if (!el.goalsMissingData) return;
  el.goalsMissingData.hidden = !items.length;
  el.goalsMissingData.innerHTML = items.length
    ? `
      <section class="goals-missing-card">
        <strong>Dados pendentes para a meta</strong>
        <div class="goals-missing-items">
          ${items
            .map(
              (process) => `
                <article class="goal-contract-row missing">
                  <div>
                    <strong>${escapeHtml(process.clientName || "Cliente sem nome")}</strong>
                    <span>${escapeHtml(goalMissingRegularizationLabel(process))}</span>
                  </div>
                  <button class="small-button" type="button" data-edit-regularization="${process.id}"><i data-lucide="pencil"></i> Preencher</button>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    `
    : "";
}

function bindGoalActions() {
  document.querySelectorAll("[data-goal-month]").forEach((button) => {
    button.onclick = () => {
      activeGoalsMonth = button.dataset.goalMonth;
      renderGoalsDashboard();
    };
  });
  document.querySelectorAll("[data-open-goal-client]").forEach((button) => {
    button.onclick = () => openClientById(button.dataset.openGoalClient);
  });
  document.querySelectorAll("#goalsSection [data-edit-regularization]").forEach((button) => {
    button.onclick = () => openRegularizationDialog(button.dataset.editRegularization);
  });
}

function openGoalsDialog() {
  if (currentUser.role !== "admin") return;
  state.goals = normalizeGoalSettings(state.goals);
  openSimpleDialog("Editar metas", [
    { label: "Piso mensal", name: "floor", type: "text", value: state.goals.floor },
    { label: "Meta mensal", name: "target", type: "text", value: state.goals.target },
    { label: "Supermeta mensal", name: "stretch", type: "text", value: state.goals.stretch },
  ], (values) => {
    const next = normalizeGoalSettings(values);
    if (currencyAmount(next.floor) <= 0 || currencyAmount(next.target) <= 0 || currencyAmount(next.stretch) <= 0) {
      alert("Informe valores maiores que zero para as metas.");
      return false;
    }
    if (currencyAmount(next.floor) > currencyAmount(next.target) || currencyAmount(next.target) > currencyAmount(next.stretch)) {
      alert("Use a ordem Piso menor que Meta menor que Supermeta.");
      return false;
    }
    state.goals = next;
    saveState();
    renderGoalsDashboard();
  });
}

function companyGoalsData(year) {
  const contracts = goalContracts().filter((contract) => contract.contractClosedDate?.startsWith(`${year}-`));
  const months = Array.from({ length: 12 }, (_, index) => {
    const key = `${year}-${String(index + 1).padStart(2, "0")}`;
    const monthContracts = contracts.filter((contract) => contract.contractClosedDate?.startsWith(key));
    return {
      key,
      label: goalMonthName(key),
      contracts: monthContracts,
      total: monthContracts.reduce((sum, contract) => sum + contract.amount, 0),
    };
  });
  return {
    contracts,
    months,
    total: contracts.reduce((sum, contract) => sum + contract.amount, 0),
    missingRegularization: state.regularizationClients.filter((process) => !process.contractClosedDate || currencyAmount(process.feeValue) === null),
  };
}

function goalContracts() {
  const clientContracts = state.clients
    .map((client) => ({
      id: client.id,
      contractId: client.contractId || `inss:${client.id}`,
      canonicalClientId: client.canonicalClientId || "",
      source: "INSS de obras",
      sourceType: "client",
      clientName: client.clientName,
      contractClosedDate: client.contractClosedDate,
      amount: currencyAmount(client.feeValue),
      origin: client.clientOrigin,
      ownerId: client.internalOwner,
      financeStatus: client.financeStatus,
    }))
    .filter((contract) => contract.contractClosedDate && contract.amount !== null);

  const regularizationContracts = state.regularizationClients
    .map((process) => ({
      id: process.id,
      contractId: process.contractId || `regularization:${process.id}`,
      canonicalClientId: process.canonicalClientId || "",
      source: "Regularização",
      sourceType: "regularization",
      clientName: process.clientName,
      contractClosedDate: process.contractClosedDate,
      amount: currencyAmount(process.feeValue),
      origin: process.clientOrigin,
      ownerId: "",
      financeStatus: process.financeStatus || getRegularizationStatuses(process).map((status) => status.name).join(", "),
    }))
    .filter((contract) => contract.contractClosedDate && contract.amount !== null);

  const deduplicated = new Map();
  [...regularizationContracts, ...clientContracts].forEach((contract) => {
    const key = contract.contractId || `${contract.sourceType}:${contract.id}`;
    const existing = deduplicated.get(key);
    if (!existing || contract.sourceType === "client") deduplicated.set(key, contract);
  });
  return [...deduplicated.values()].sort((a, b) => a.contractClosedDate.localeCompare(b.contractClosedDate));
}

function goalNumericSettings() {
  state.goals = normalizeGoalSettings(state.goals);
  return {
    floor: currencyAmount(state.goals.floor) || 15000,
    target: currencyAmount(state.goals.target) || 20000,
    stretch: currencyAmount(state.goals.stretch) || 25000,
  };
}

function monthlyGoalLevel(total, settings) {
  if (total >= settings.stretch) return { label: "Supermeta batida", className: "super" };
  if (total >= settings.target) return { label: "Meta batida", className: "target" };
  if (total >= settings.floor) return { label: "Piso batido", className: "floor" };
  return { label: "Abaixo do piso", className: "below" };
}

function goalMonthMessage(total, settings) {
  if (total >= settings.stretch) return "Supermeta batida";
  if (total >= settings.target) return `Meta batida | faltam ${calculatedCurrency(settings.stretch - total)} para a supermeta`;
  if (total >= settings.floor) return `Piso batido | faltam ${calculatedCurrency(settings.target - total)} para a meta`;
  return `Faltam ${calculatedCurrency(settings.floor - total)} para o piso`;
}

function goalLevelLabel(total, target, stretch) {
  if (total >= stretch) return "Supermeta anual batida";
  if (total >= target) return "Meta anual batida";
  return "Em andamento";
}

function goalMonthName(monthKey) {
  const parts = String(monthKey || "").split("-");
  const month = parts.length > 1 ? parts[1] : parts[0];
  return monthName(String(month || "").padStart(2, "0"));
}

function goalMissingRegularizationLabel(process = {}) {
  const missing = [];
  if (!process.contractClosedDate) missing.push("mês de fechamento");
  if (currencyAmount(process.feeValue) === null) missing.push("valor dos honorários");
  return `Falta ${missing.join(" e ")}`;
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function renderMarketing() {
  if (!currentUser || !el.marketingWorkspace) return;
  state.marketingItems = Array.isArray(state.marketingItems)
    ? state.marketingItems.map(normalizeMarketingItem)
    : [];
  renderMarketingFilters();
  const items = filteredMarketingItems();
  el.marketingWorkspace.innerHTML = `
    ${renderMarketingProduction(items)}
    ${renderMarketingCalendar(items)}
  `;

  bindMarketingWorkspaceActions();
  refreshIcons();
}

function renderMarketingFilters() {
  const ownerValue = el.marketingOwnerFilter.value;
  const channelValue = el.marketingChannelFilter.value;
  el.marketingOwnerFilter.innerHTML = `<option value="">Todos os responsáveis</option>${state.users
    .map((user) => `<option value="${escapeAttr(user.id)}">${escapeHtml(user.name)}</option>`)
    .join("")}`;
  el.marketingChannelFilter.innerHTML = `<option value="">Todos os canais</option>${MARKETING_CHANNELS
    .map((channel) => `<option value="${escapeAttr(channel)}">${escapeHtml(channel)}</option>`)
    .join("")}`;
  el.marketingOwnerFilter.value = [...state.users.map((user) => user.id), ""].includes(ownerValue) ? ownerValue : "";
  el.marketingChannelFilter.value = [...MARKETING_CHANNELS, ""].includes(channelValue) ? channelValue : "";
}

function filteredMarketingItems() {
  const query = normalize(el.marketingSearchInput.value);
  const ownerId = el.marketingOwnerFilter.value;
  const channel = el.marketingChannelFilter.value;
  return state.marketingItems
    .filter((item) => {
      const client = item.clientId ? findLinkedClientRecord(item.clientId, item.clientSource) : null;
      const haystack = normalize([
        item.title,
        item.description,
        item.pillar,
        item.format,
        marketingChannelLabel(item),
        item.objective,
        item.caption,
        client?.clientName,
      ].join(" "));
      return (
        (!query || haystack.includes(query))
        && (!ownerId || item.ownerId === ownerId)
        && (!channel || normalizeMarketingChannels(item).includes(channel))
      );
    })
    .sort((a, b) => marketingSortTimestamp(b) - marketingSortTimestamp(a));
}

function marketingSortTimestamp(item) {
  return new Date(item.publishDate || item.productionDate || item.updatedAt || item.createdAt || 0).getTime() || 0;
}

function renderMarketingCalendar(items) {
  const days = monthCalendarDays(activeMarketingDate);
  const activeMonth = activeMarketingDate.getMonth();
  const activeYear = activeMarketingDate.getFullYear();
  const rawMonthLabel = activeMarketingDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const monthLabel = `${rawMonthLabel.charAt(0).toUpperCase()}${rawMonthLabel.slice(1)}`;
  const scheduled = items.filter((item) => item.kind === "content" && item.publishDate);
  const byDay = scheduled.reduce((map, item) => {
    if (!map.has(item.publishDate)) map.set(item.publishDate, []);
    map.get(item.publishDate).push(item);
    return map;
  }, new Map());
  const upcoming = scheduled
    .filter((item) => item.publishDate >= localDateKey() && item.status !== "Publicado")
    .sort((a, b) => `${a.publishDate}T${a.publishTime || "23:59"}`.localeCompare(`${b.publishDate}T${b.publishTime || "23:59"}`))
    .slice(0, 3);

  return `
    <div class="marketing-calendar-layout">
      <section class="marketing-calendar-panel">
        <header class="marketing-calendar-heading">
          <div class="marketing-calendar-title-row">
            <h3>Calendário · ${escapeHtml(monthLabel)}</h3>
            <div class="marketing-month-controls">
              <button class="icon-button" type="button" data-marketing-month="-1" aria-label="Mês anterior"><i data-lucide="chevron-left"></i></button>
              <button class="secondary-button" type="button" data-marketing-today>Hoje</button>
              <button class="icon-button" type="button" data-marketing-month="1" aria-label="Próximo mês"><i data-lucide="chevron-right"></i></button>
            </div>
          </div>
          <div class="marketing-format-legend" aria-label="Cores dos formatos de conteúdo">
            <span><i class="format-reels"></i> Reels / Vídeo</span>
            <span><i class="format-stories"></i> Stories</span>
            <span><i class="format-post"></i> Post / Carrossel</span>
            <span><i class="format-none"></i> Sem formato</span>
          </div>
        </header>
        <div class="marketing-calendar-frame">
          <div class="marketing-calendar-scroll">
            <div class="marketing-calendar-weekdays">
              ${["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => `<span>${day}</span>`).join("")}
            </div>
            <div class="marketing-calendar-grid">
              ${days.map((date) => renderMarketingCalendarDay(date, byDay.get(localDateKey(date)) || [], activeMonth, activeYear)).join("")}
            </div>
          </div>
        </div>
      </section>
      <aside class="marketing-planning-sidebar">
        <section class="marketing-upcoming-panel">
          <header class="marketing-upcoming-heading">
            <p class="eyebrow">Próximas postagens</p>
            <h3>Programação</h3>
          </header>
          <div class="marketing-upcoming-list">
            ${upcoming.length ? upcoming.map(renderMarketingUpcomingItem).join("") : `<p class="marketing-upcoming-empty">Nada programado.</p>`}
          </div>
        </section>
        ${renderMarketingIdeas(items)}
      </aside>
    </div>
  `;
}

function renderMarketingCalendarDay(date, items, activeMonth, activeYear) {
  const dateKey = localDateKey(date);
  const outside = date.getMonth() !== activeMonth || date.getFullYear() !== activeYear;
  const today = dateKey === localDateKey();
  const visible = items.slice(0, 3);
  return `
    <article class="marketing-calendar-day ${outside ? "outside" : ""} ${today ? "today" : ""}" data-new-marketing-date="${escapeAttr(dateKey)}">
      <header><span>${date.getDate()}</span>${today ? `<small>Hoje</small>` : ""}</header>
      <div class="marketing-day-items">
        ${visible.map((item) => `
          <button class="marketing-calendar-entry format-${marketingSlug(item.format || "Outro")}" type="button" data-open-marketing="${escapeAttr(item.id)}" title="${escapeAttr(`${item.format || "Conteúdo"}: ${item.title}`)}">
            <span class="sr-only">${escapeHtml([item.format || "Sem formato", marketingChannelLabel(item)].filter(Boolean).join(" · "))}</span>
            <strong>${escapeHtml(item.title)}</strong>
          </button>
        `).join("")}
        ${items.length > visible.length ? `<span class="marketing-more-items">+${items.length - visible.length}</span>` : ""}
      </div>
    </article>
  `;
}

function renderMarketingUpcomingItem(item) {
  return `
    <button class="marketing-upcoming-item format-${marketingSlug(item.format || "Outro")} ${item.status === "Agendado" ? "scheduled" : ""}" type="button" data-open-marketing="${escapeAttr(item.id)}">
      <span class="marketing-date-block"><strong>${escapeHtml(item.publishDate.slice(8, 10))}</strong><small>${escapeHtml(monthName(item.publishDate.slice(5, 7)).slice(0, 3).toUpperCase())}</small></span>
      <span class="marketing-upcoming-copy">
        <strong>${escapeHtml(item.title || "Conteúdo sem título")}</strong>
        <small>${escapeHtml([item.format || "Sem formato", item.status || "Sem status"].join(" · "))}</small>
      </span>
    </button>
  `;
}

function renderMarketingProduction(items) {
  const contents = items.filter((item) => item.kind === "content");
  return `
    <section class="marketing-board-panel">
      <header class="marketing-board-heading">
        <h3>Produção</h3>
        <span>${contents.length} ${contents.length === 1 ? "conteúdo" : "conteúdos"} · arraste os cartões entre as etapas</span>
      </header>
      <div class="marketing-pipeline">
        ${MARKETING_CONTENT_STATUSES.map((status, index) => {
          const statusItems = contents.filter((item) => item.status === status);
          const expanded = expandedMarketingStages.has(status);
          const visibleItems = expanded ? statusItems : statusItems.slice(0, MARKETING_PIPELINE_PREVIEW_LIMIT);
          const hiddenCount = Math.max(0, statusItems.length - visibleItems.length);
          return `
            <section class="marketing-pipeline-column status-${marketingSlug(status)}" data-marketing-drop-stage="${escapeAttr(status)}" aria-label="Etapa ${escapeAttr(status)}. Solte cartões aqui para alterar a etapa.">
              <header><span><small>${String(index + 1).padStart(2, "0")}</small>${escapeHtml(status)}</span><strong class="${statusItems.length ? "has-items" : ""}">${statusItems.length}</strong></header>
              <div class="marketing-pipeline-dropzone">
                ${visibleItems.length ? visibleItems.map(renderMarketingPipelineCard).join("") : `<p class="marketing-column-empty">Vazio</p>`}
                ${statusItems.length > MARKETING_PIPELINE_PREVIEW_LIMIT ? `
                  <button class="marketing-stage-more" type="button" data-marketing-stage-expand="${escapeAttr(status)}" aria-expanded="${expanded}">
                    ${expanded ? "Mostrar menos" : `+${hiddenCount} mais`}
                  </button>
                ` : ""}
              </div>
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderMarketingPipelineCard(item) {
  const linked = item.clientId ? findLinkedClientRecord(item.clientId, item.clientSource) : null;
  const owner = ownerName(item.ownerId);
  const itemDate = item.publishDate || item.productionDate;
  const dateLabel = itemDate ? formatDate(itemDate).slice(0, 5) : "Sem data";
  return `
    <article class="marketing-pipeline-card format-${marketingSlug(item.format || "Outro")}" draggable="true" data-marketing-drag-item="${escapeAttr(item.id)}" aria-label="${escapeAttr(item.title || "Conteúdo sem título")}. Arraste para alterar a etapa.">
      <button class="marketing-card-open" type="button" data-open-marketing="${escapeAttr(item.id)}">
        <span class="marketing-card-meta">${escapeHtml([item.format || "Conteúdo", marketingChannelLabel(item)].filter(Boolean).join(" · "))}</span>
        <strong>${escapeHtml(item.title || "Conteúdo sem título")}</strong>
        ${linked ? `<small>${escapeHtml(linked.clientName)}</small>` : ""}
      </button>
      <div class="marketing-card-footer">
        <span class="marketing-card-owner" title="${escapeAttr(owner)}"><i>${escapeHtml((owner || "?").charAt(0).toUpperCase())}</i><span>${escapeHtml(dateLabel)}</span></span>
      </div>
    </article>
  `;
}

function renderMarketingIdeas(items) {
  const ideas = items.filter((item) => item.kind === "idea" && (!activeMarketingIdeaObjective || item.objective === activeMarketingIdeaObjective));
  const visibleIdeas = expandedMarketingIdeas ? ideas : ideas.slice(0, MARKETING_IDEA_PREVIEW_LIMIT);
  return `
    <section class="marketing-ideas-panel marketing-ideas-rail">
      <header class="marketing-ideas-heading">
        <div class="marketing-ideas-title"><h3>Banco de ideias</h3><span>${ideas.length}</span></div>
        <button class="icon-button" type="button" data-new-marketing-idea aria-label="Nova ideia" title="Nova ideia"><i data-lucide="plus"></i></button>
      </header>
      <div class="marketing-idea-filters" role="group" aria-label="Filtrar ideias por objetivo">
        ${[["", "Todas"], ...MARKETING_OBJECTIVES.map((objective) => [objective, objective])].map(([value, label]) => `
          <button class="${activeMarketingIdeaObjective === value ? "active" : ""}" type="button" data-marketing-idea-objective="${escapeAttr(value)}" aria-pressed="${activeMarketingIdeaObjective === value}">${escapeHtml(label)}</button>
        `).join("")}
      </div>
      <div class="marketing-ideas-list">
        ${visibleIdeas.length ? visibleIdeas.map(renderMarketingIdeaItem).join("") : `<p class="empty-state">Nenhuma ideia neste filtro.</p>`}
      </div>
      ${ideas.length > MARKETING_IDEA_PREVIEW_LIMIT ? `
        <button class="marketing-ideas-toggle" type="button" data-marketing-ideas-toggle aria-expanded="${expandedMarketingIdeas}">
          ${expandedMarketingIdeas ? "Mostrar menos" : `Ver todas as ${ideas.length} ideias`}
        </button>
      ` : ""}
    </section>
  `;
}

function renderMarketingIdeaItem(item) {
  const createdDate = item.createdAt?.slice(0, 10);
  return `
    <article class="marketing-idea-item">
      <div class="marketing-idea-copy">
        <div class="marketing-idea-title-row">
          <button class="marketing-idea-open" type="button" data-open-marketing="${escapeAttr(item.id)}">
            <strong>${escapeHtml(item.title || "Ideia sem título")}</strong>
          </button>
          ${item.objective ? `<span class="marketing-idea-objective">${escapeHtml(item.objective)}</span>` : ""}
        </div>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        <div class="marketing-idea-footer">
          <small>Por ${escapeHtml(ownerName(item.createdBy))}${createdDate ? ` · ${escapeHtml(formatDate(createdDate))}` : ""}</small>
          <button class="marketing-idea-produce" type="button" data-convert-marketing-idea="${escapeAttr(item.id)}">Produzir <i data-lucide="arrow-right"></i></button>
        </div>
      </div>
    </article>
  `;
}

function bindMarketingWorkspaceActions() {
  el.marketingWorkspace.querySelectorAll("[data-open-marketing]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (marketingDragSuppressClick) {
        event.preventDefault();
        return;
      }
      openMarketingDialog(button.dataset.openMarketing);
    });
  });
  el.marketingWorkspace.querySelectorAll("[data-new-marketing-date]").forEach((day) => {
    day.addEventListener("click", () => openMarketingDialog("", "content", { publishDate: day.dataset.newMarketingDate }));
  });
  el.marketingWorkspace.querySelectorAll("[data-marketing-month]").forEach((button) => {
    button.addEventListener("click", () => {
      activeMarketingDate = new Date(activeMarketingDate.getFullYear(), activeMarketingDate.getMonth() + Number(button.dataset.marketingMonth), 1);
      renderMarketing();
    });
  });
  el.marketingWorkspace.querySelector("[data-marketing-today]")?.addEventListener("click", () => {
    activeMarketingDate = new Date();
    renderMarketing();
  });
  el.marketingWorkspace.querySelectorAll("[data-marketing-status]").forEach((select) => {
    select.addEventListener("change", () => updateMarketingStatus(select.dataset.marketingStatus, select.value));
  });
  bindMarketingPipelineDragAndDrop();
  el.marketingWorkspace.querySelectorAll("[data-marketing-stage-expand]").forEach((button) => {
    button.addEventListener("click", () => {
      const status = button.dataset.marketingStageExpand || "";
      if (expandedMarketingStages.has(status)) expandedMarketingStages.delete(status);
      else expandedMarketingStages.add(status);
      renderMarketing();
    });
  });
  el.marketingWorkspace.querySelectorAll("[data-marketing-idea-objective]").forEach((button) => {
    button.addEventListener("click", () => {
      activeMarketingIdeaObjective = button.dataset.marketingIdeaObjective || "";
      expandedMarketingIdeas = false;
      renderMarketing();
    });
  });
  el.marketingWorkspace.querySelector("[data-marketing-ideas-toggle]")?.addEventListener("click", () => {
    expandedMarketingIdeas = !expandedMarketingIdeas;
    renderMarketing();
  });
  el.marketingWorkspace.querySelector("[data-new-marketing-content]")?.addEventListener("click", () => openMarketingDialog("", "content"));
  el.marketingWorkspace.querySelector("[data-new-marketing-idea]")?.addEventListener("click", () => openMarketingDialog("", "idea"));
  el.marketingWorkspace.querySelectorAll("[data-convert-marketing-idea]").forEach((button) => {
    button.addEventListener("click", () => convertMarketingIdea(button.dataset.convertMarketingIdea));
  });
}

function bindMarketingPipelineDragAndDrop() {
  const cards = [...el.marketingWorkspace.querySelectorAll("[data-marketing-drag-item]")];
  const columns = [...el.marketingWorkspace.querySelectorAll("[data-marketing-drop-stage]")];
  if (!cards.length || !columns.length) return;

  let draggedItemId = "";
  const clearDragState = () => {
    cards.forEach((card) => {
      card.classList.remove("is-dragging");
      card.setAttribute("aria-grabbed", "false");
    });
    columns.forEach((column) => column.classList.remove("is-drag-over"));
    el.marketingWorkspace.classList.remove("is-dragging-card");
  };

  cards.forEach((card) => {
    card.setAttribute("aria-grabbed", "false");
    card.addEventListener("dragstart", (event) => {
      draggedItemId = card.dataset.marketingDragItem || "";
      if (!draggedItemId) {
        event.preventDefault();
        return;
      }
      marketingDragSuppressClick = true;
      card.classList.add("is-dragging");
      card.setAttribute("aria-grabbed", "true");
      el.marketingWorkspace.classList.add("is-dragging-card");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", draggedItemId);
      }
    });
    card.addEventListener("dragend", () => {
      clearDragState();
      draggedItemId = "";
      window.setTimeout(() => {
        marketingDragSuppressClick = false;
      }, 0);
    });
  });

  columns.forEach((column) => {
    column.addEventListener("dragenter", (event) => {
      if (!draggedItemId) return;
      event.preventDefault();
      columns.forEach((candidate) => candidate.classList.toggle("is-drag-over", candidate === column));
    });
    column.addEventListener("dragover", (event) => {
      if (!draggedItemId) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    });
    column.addEventListener("dragleave", (event) => {
      if (!column.contains(event.relatedTarget)) column.classList.remove("is-drag-over");
    });
    column.addEventListener("drop", (event) => {
      event.preventDefault();
      const itemId = event.dataTransfer?.getData("text/plain") || draggedItemId;
      const nextStatus = column.dataset.marketingDropStage || "";
      clearDragState();
      draggedItemId = "";
      if (itemId && nextStatus) updateMarketingStatus(itemId, nextStatus);
      window.setTimeout(() => {
        marketingDragSuppressClick = false;
      }, 0);
    });
  });
}

function marketingSlug(value) {
  return normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function openMarketingDialog(itemId = "", kind = "content", preset = {}) {
  const existing = itemId ? state.marketingItems.find((item) => item.id === itemId) : null;
  const item = existing
    ? normalizeMarketingItem(existing)
    : normalizeMarketingItem({
        id: "",
        kind,
        ownerId: currentUser.id,
        objective: "Informar",
        channels: ["Instagram"],
        ...preset,
        createdBy: currentUser.id,
      });
  activeMarketingItemId = existing?.id || "";
  activeMarketingDraftKind = item.kind;
  el.marketingForm.classList.toggle("idea-mode", item.kind === "idea");
  el.marketingDialog.classList.toggle("idea-dialog", item.kind === "idea");
  el.marketingDialog.classList.toggle("content-dialog", item.kind !== "idea");
  el.marketingDialogTitle.textContent = item.kind === "idea" ? (existing ? "Editar ideia" : "Nova ideia") : (existing ? "Editar conteúdo" : "Novo conteúdo");
  el.marketingDialogSubtitle.textContent = item.kind === "idea" ? "Registre o tema agora e desenvolva quando estiver pronta." : "Planeje a produção, o roteiro e a publicação.";
  el.marketingTitleInput.value = item.title;
  el.marketingDescriptionInput.value = item.description;
  el.marketingPillarInput.value = item.pillar;
  el.marketingFormatInput.innerHTML = marketingSelectOptions(MARKETING_FORMATS, item.format, "Selecione");
  renderMarketingFormatChoices(item.format);
  renderMarketingChannelPicker(item.channels);
  el.marketingOwnerInput.innerHTML = `<option value="">Sem responsável</option>${userOptions(item.ownerId)}`;
  el.marketingContentStatusInput.innerHTML = MARKETING_CONTENT_STATUSES.map((status) => `<option value="${escapeAttr(status)}" ${status === item.status ? "selected" : ""}>${escapeHtml(status)}</option>`).join("");
  el.marketingPriorityInput.innerHTML = taskPriorityValues().map((priority) => `<option value="${escapeAttr(priority)}" ${priority === item.priority ? "selected" : ""}>${escapeHtml(priority)}</option>`).join("");
  renderMarketingPriorityChoices(item.priority);
  el.marketingClientInput.innerHTML = linkedClientOptions().map((option) => {
    const selected = item.clientId && linkedClientValue(item.clientSource, item.clientId) === option.value;
    return `<option value="${escapeAttr(option.value)}" ${selected ? "selected" : ""}>${escapeHtml(option.label)}</option>`;
  }).join("");
  el.marketingProductionDateInput.value = item.productionDate;
  el.marketingPublishDateInput.value = item.publishDate;
  el.marketingPublishTimeInput.value = item.publishTime;
  el.marketingFreeScriptInput.value = marketingFreeScriptValue(item);
  el.marketingCaptionInput.value = item.caption;
  el.marketingAssetLinkInput.value = item.assetLink;
  activeMarketingTaskDrafts = item.kind === "content" ? marketingTasksForItem(item) : [];
  activeMarketingExpandedTaskId = "";
  activeMarketingTaskNoteIds = new Set(activeMarketingTaskDrafts.filter((task) => task.followUpNotes).map((task) => task.id));
  activeMarketingHistoryExpanded = true;
  el.marketingProductionSection.hidden = item.kind === "idea";
  el.marketingContentDetails.hidden = item.kind === "idea";
  el.marketingTasksSection.hidden = item.kind === "idea";
  el.saveMarketingDraftButton.hidden = item.kind === "idea";
  el.deleteMarketingItemButton.hidden = !existing || currentUser.role !== "admin";
  document.querySelectorAll('input[name="marketingObjective"]').forEach((input) => {
    input.checked = input.value === item.objective;
  });
  renderMarketingTasksEditor();
  renderMarketingDialogHistory(item, Boolean(existing));
  el.marketingDialog.showModal();
  refreshIcons();
  window.setTimeout(() => el.marketingTitleInput.focus(), 0);
}

function renderMarketingChannelPicker(selectedChannels = []) {
  const selected = new Set(normalizeMarketingChannels({ channels: selectedChannels }));
  const orderedChannels = [...MARKETING_DIALOG_CHANNELS, ...MARKETING_CHANNELS.filter((channel) => !MARKETING_DIALOG_CHANNELS.includes(channel))];
  el.marketingChannelInput.innerHTML = orderedChannels.map((channel) => `
    <label class="${MARKETING_DIALOG_CHANNELS.includes(channel) || selected.has(channel) ? "" : "secondary-channel"}">
      <input type="checkbox" value="${escapeAttr(channel)}" ${selected.has(channel) ? "checked" : ""} />
      <span>${escapeHtml(channel)}</span>
    </label>
  `).join("");
  el.marketingChannelInput.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener("change", updateMarketingChannelSummary);
  });
  updateMarketingChannelSummary();
}

function selectedMarketingChannels() {
  return [...el.marketingChannelInput.querySelectorAll('input[type="checkbox"]:checked')]
    .map((input) => input.value)
    .filter((channel) => MARKETING_CHANNELS.includes(channel));
}

function updateMarketingChannelSummary() {
  const channels = selectedMarketingChannels();
  el.marketingChannelSummary.textContent = channels.length ? channels.join(", ") : "Selecione";
  el.marketingChannelPicker.classList.toggle("has-selection", channels.length > 0);
}

function renderMarketingFormatChoices(selectedFormat = "") {
  if (!el.marketingFormatChoices) return;
  const orderedFormats = [...MARKETING_DIALOG_FORMATS, ...MARKETING_FORMATS.filter((format) => !MARKETING_DIALOG_FORMATS.includes(format))];
  el.marketingFormatChoices.innerHTML = orderedFormats.map((format) => {
    const active = format === selectedFormat;
    const secondary = !MARKETING_DIALOG_FORMATS.includes(format) && !active;
    return `<button class="${active ? "active" : ""} ${secondary ? "secondary-format" : ""}" type="button" data-marketing-format-choice="${escapeAttr(format)}" aria-pressed="${active}">${escapeHtml(format)}</button>`;
  }).join("");
}

function renderMarketingPriorityChoices(selectedPriority = "Normal") {
  if (!el.marketingPriorityChoices) return;
  el.marketingPriorityChoices.innerHTML = ["Normal", "Importante"].map((priority) => {
    const active = priority === selectedPriority;
    return `<button class="${active ? "active" : ""}" type="button" data-marketing-priority-choice="${escapeAttr(priority)}" aria-pressed="${active}">${escapeHtml(priority)}</button>`;
  }).join("");
}

function marketingTasksForItem(item = {}) {
  if (!item.id) return [];
  return state.internalTasks
    .filter((task) => task.marketingItemId === item.id || (item.taskId && task.id === item.taskId))
    .map((task) => normalizeInternalTask({ ...task, marketingItemId: item.id }));
}

function createMarketingTaskDraft(overrides = {}) {
  return normalizeInternalTask({
    id: id(),
    title: "",
    description: "",
    followUpNotes: "",
    ownerId: el.marketingOwnerInput.value || currentUser.id,
    dueDate: el.marketingProductionDateInput.value || el.marketingPublishDateInput.value || localDateKey(),
    status: "Pendente",
    priority: el.marketingPriorityInput.value || "Normal",
    visibility: "team",
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    ...overrides,
  });
}

function marketingTaskStatusLabel(status = "Pendente") {
  return normalizeTaskStatus(status);
}

function marketingTaskDueLabel(dueDate = "") {
  if (!dueDate) return "Sem data";
  if (dueDate === localDateKey()) return "Hoje";
  if (dueDate === localDateKey(addDays(new Date(), 1))) return "Amanhã";
  return formatDate(dueDate);
}

function marketingTaskOwner(task = {}) {
  const name = task.ownerId ? ownerName(task.ownerId) : "Sem responsável";
  return {
    name,
    initial: name === "Sem responsável" ? "?" : name.trim().charAt(0).toUpperCase(),
  };
}

function renderMarketingTaskEditor(task) {
  const today = localDateKey();
  const tomorrow = localDateKey(addDays(new Date(), 1));
  const sevenDays = localDateKey(addDays(new Date(), 7));
  const statusChoices = taskEditorStatusChoices(task);
  const validDate = isValidTaskDueDate(task.dueDate);
  const showFollowUp = activeMarketingTaskNoteIds.has(task.id) || Boolean(task.followUpNotes);
  const optionButton = (field, value, label, active) => `
    <button class="marketing-task-option ${active ? "active" : ""}" type="button" data-marketing-task-option="${escapeAttr(field)}" data-task-id="${escapeAttr(task.id)}" data-task-value="${escapeAttr(value)}" aria-pressed="${active}">${escapeHtml(label)}</button>
  `;
  const ownerButtons = activeTeamUsers().map((user) => {
    const active = task.ownerId === user.id;
    const initial = user.name.trim().charAt(0).toUpperCase() || "?";
    return `
      <button class="marketing-task-option marketing-task-owner-option ${active ? "active" : ""}" type="button" data-marketing-task-option="ownerId" data-task-id="${escapeAttr(task.id)}" data-task-value="${escapeAttr(user.id)}" aria-pressed="${active}">
        <span>${escapeHtml(initial)}</span>${escapeHtml(user.name)}
      </button>
    `;
  }).join("");
  return `
    <div class="marketing-task-editor">
      <label class="marketing-task-title-field">
        <span class="sr-only">Título da tarefa</span>
        <input data-marketing-task-field="title" data-task-id="${escapeAttr(task.id)}" value="${escapeAttr(task.title)}" maxlength="160" placeholder="Título da tarefa" required />
      </label>
      <label class="marketing-task-description-field">
        <span class="sr-only">Descrição da tarefa</span>
        <textarea data-marketing-task-field="description" data-task-id="${escapeAttr(task.id)}" rows="3" maxlength="1800" placeholder="Descrição, objetivo ou contexto">${escapeHtml(task.description)}</textarea>
      </label>
      <div class="marketing-task-controls">
        <div class="marketing-task-control-row">
          <span class="marketing-task-control-label"><i data-lucide="user-round"></i> Responsável</span>
          <div class="marketing-task-options marketing-task-owner-options">
            ${ownerButtons}
          </div>
        </div>
        <div class="marketing-task-control-row">
          <span class="marketing-task-control-label"><i data-lucide="calendar-days"></i> Prazo <span class="task-required-mark" aria-hidden="true">*</span></span>
          <div class="marketing-task-options marketing-task-date-options">
            <input class="marketing-task-date-input" type="date" aria-label="Prazo" aria-invalid="${!validDate}" aria-describedby="marketingTaskDueError" required data-marketing-task-field="dueDate" data-task-id="${escapeAttr(task.id)}" value="${escapeAttr(task.dueDate)}" />
            ${optionButton("dueDate", today, "Hoje", task.dueDate === today)}
            ${optionButton("dueDate", tomorrow, "Amanhã", task.dueDate === tomorrow)}
            ${optionButton("dueDate", sevenDays, "+7 dias", task.dueDate === sevenDays)}
            <small id="marketingTaskDueError" class="task-required-error" ${validDate ? "hidden" : ""}>Defina o prazo para criar a tarefa</small>
          </div>
        </div>
        <div class="marketing-task-control-row">
          <span class="marketing-task-control-label"><i data-lucide="flag"></i> Prioridade</span>
          <div class="marketing-task-options">
            ${taskPriorityValues().map((priority) => optionButton("priority", priority, priority, task.priority === priority)).join("")}
          </div>
        </div>
        <div class="marketing-task-control-row">
          <span class="marketing-task-control-label"><i data-lucide="clock-3"></i> Status</span>
          <div class="marketing-task-options">
            ${statusChoices.map(({ value, label }) => optionButton("status", value, label, marketingTaskStatusLabel(task.status) === label)).join("")}
          </div>
        </div>
        <div class="marketing-task-control-row">
          <span class="marketing-task-control-label"><i data-lucide="eye"></i> Visibilidade</span>
          <div class="marketing-task-options">
            ${optionButton("visibility", "team", "Equipe", task.visibility !== "admin")}
            ${optionButton("visibility", "admin", "Somente admin", task.visibility === "admin")}
          </div>
        </div>
      </div>
      <div class="marketing-task-editor-footer">
        <button class="marketing-task-follow-up ${showFollowUp ? "active" : ""}" type="button" data-marketing-task-note="${escapeAttr(task.id)}"><i data-lucide="plus"></i> Anotação de acompanhamento</button>
        <button class="primary-button marketing-task-save" type="button" data-marketing-task-save="${escapeAttr(task.id)}" ${taskEditorCanSave(task.title, task.dueDate) ? "" : "disabled"}><i data-lucide="check"></i> Salvar tarefa</button>
      </div>
      ${showFollowUp ? `
        <label class="marketing-task-follow-up-field">
          <span>Anotação de acompanhamento</span>
          <textarea data-marketing-task-field="followUpNotes" data-task-id="${escapeAttr(task.id)}" rows="2" maxlength="1200" placeholder="Registre uma orientação ou observação">${escapeHtml(task.followUpNotes)}</textarea>
        </label>
      ` : ""}
    </div>
  `;
}

function renderMarketingTasksEditor() {
  if (!el.marketingTaskList || !el.marketingTaskCount) return;
  el.marketingTaskCount.textContent = String(activeMarketingTaskDrafts.length);
  el.marketingTaskList.innerHTML = activeMarketingTaskDrafts.map((task, index) => {
    const expanded = task.id === activeMarketingExpandedTaskId;
    const owner = marketingTaskOwner(task);
    return `
      <article class="marketing-task-card ${expanded ? "expanded" : ""}" data-marketing-task-card="${escapeAttr(task.id)}">
        <div class="marketing-task-card-header">
          <span class="marketing-task-index">${index + 1}</span>
          <div class="marketing-task-card-copy">
            <strong data-marketing-task-title-summary="${escapeAttr(task.id)}">${escapeHtml(task.title || "Nova tarefa")}</strong>
            <div class="marketing-task-meta">
              <span class="marketing-task-owner-avatar ${taskOwnerClass(task.ownerId)}">${escapeHtml(owner.initial)}</span>
              <span>${escapeHtml(owner.name)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(marketingTaskDueLabel(task.dueDate))}</span>
              <span class="marketing-task-meta-pill">${escapeHtml(marketingTaskStatusLabel(task.status))}</span>
              <span class="marketing-task-meta-pill priority-${marketingSlug(task.priority)}">${escapeHtml(task.priority)}</span>
            </div>
          </div>
          <button class="icon-button marketing-task-toggle" type="button" data-marketing-task-toggle="${escapeAttr(task.id)}" aria-label="${expanded ? "Recolher" : "Editar"} tarefa" aria-expanded="${expanded}"><i data-lucide="chevron-${expanded ? "up" : "down"}"></i></button>
          <button class="icon-button marketing-task-delete" type="button" data-marketing-task-delete="${escapeAttr(task.id)}" aria-label="Excluir tarefa"><i data-lucide="trash-2"></i></button>
        </div>
        ${expanded ? renderMarketingTaskEditor(task) : ""}
      </article>
    `;
  }).join("");
  updateMarketingSaveButtonLabel();
  refreshIcons();
}

function updateMarketingSaveButtonLabel() {
  if (!el.saveMarketingItemButton) return;
  if (activeMarketingDraftKind === "idea") {
    el.saveMarketingItemButton.textContent = "Salvar ideia";
    return;
  }
  const count = activeMarketingTaskDrafts.length;
  el.saveMarketingItemButton.textContent = count
    ? `Salvar conteúdo e ${count} ${count === 1 ? "tarefa" : "tarefas"}`
    : "Salvar conteúdo";
}

function addMarketingTaskDraft() {
  const unfinished = activeMarketingTaskDrafts.find((task) => !task.title.trim());
  if (unfinished) {
    activeMarketingExpandedTaskId = unfinished.id;
    renderMarketingTasksEditor();
    focusMarketingTaskTitle(unfinished.id);
    return;
  }
  const task = createMarketingTaskDraft();
  activeMarketingTaskDrafts.push(task);
  activeMarketingExpandedTaskId = task.id;
  renderMarketingTasksEditor();
  focusMarketingTaskTitle(task.id);
}

function focusMarketingTaskTitle(taskId) {
  window.setTimeout(() => {
    const input = el.marketingTaskList?.querySelector(`[data-marketing-task-field="title"][data-task-id="${CSS.escape(taskId)}"]`);
    input?.focus();
  }, 0);
}

function marketingTaskDraft(taskId) {
  return activeMarketingTaskDrafts.find((task) => task.id === taskId) || null;
}

function handleMarketingTaskClick(event) {
  const toggle = event.target.closest("[data-marketing-task-toggle]");
  if (toggle) {
    const taskId = toggle.dataset.marketingTaskToggle;
    activeMarketingExpandedTaskId = activeMarketingExpandedTaskId === taskId ? "" : taskId;
    renderMarketingTasksEditor();
    return;
  }
  const remove = event.target.closest("[data-marketing-task-delete]");
  if (remove) {
    const taskId = remove.dataset.marketingTaskDelete;
    activeMarketingTaskDrafts = activeMarketingTaskDrafts.filter((task) => task.id !== taskId);
    activeMarketingTaskNoteIds.delete(taskId);
    if (activeMarketingExpandedTaskId === taskId) activeMarketingExpandedTaskId = "";
    renderMarketingTasksEditor();
    return;
  }
  const option = event.target.closest("[data-marketing-task-option]");
  if (option) {
    const task = marketingTaskDraft(option.dataset.taskId);
    const field = option.dataset.marketingTaskOption;
    if (!task || !["ownerId", "dueDate", "priority", "status", "visibility"].includes(field)) return;
    task[field] = option.dataset.taskValue;
    renderMarketingTasksEditor();
    return;
  }
  const note = event.target.closest("[data-marketing-task-note]");
  if (note) {
    const taskId = note.dataset.marketingTaskNote;
    if (activeMarketingTaskNoteIds.has(taskId)) activeMarketingTaskNoteIds.delete(taskId);
    else activeMarketingTaskNoteIds.add(taskId);
    renderMarketingTasksEditor();
    return;
  }
  const save = event.target.closest("[data-marketing-task-save]");
  if (save) {
    const task = marketingTaskDraft(save.dataset.marketingTaskSave);
    if (!task?.title.trim()) {
      focusMarketingTaskTitle(task?.id || "");
      return;
    }
    if (!isValidTaskDueDate(task.dueDate)) return;
    activeMarketingExpandedTaskId = "";
    renderMarketingTasksEditor();
  }
}

function handleMarketingTaskInput(event) {
  const input = event.target.closest("[data-marketing-task-field]");
  if (!input) return;
  const task = marketingTaskDraft(input.dataset.taskId);
  const field = input.dataset.marketingTaskField;
  if (!task || !["title", "description", "followUpNotes", "dueDate"].includes(field)) return;
  task[field] = input.value;
  input.setCustomValidity("");
  if (field === "title") {
    const summary = el.marketingTaskList.querySelector(`[data-marketing-task-title-summary="${CSS.escape(task.id)}"]`);
    if (summary) summary.textContent = task.title.trim() || "Nova tarefa";
  }
  const editor = input.closest(".marketing-task-editor");
  const save = editor?.querySelector("[data-marketing-task-save]");
  if (save) save.disabled = !taskEditorCanSave(task.title, task.dueDate);
  if (field === "dueDate") {
    const valid = isValidTaskDueDate(task.dueDate);
    input.setAttribute("aria-invalid", String(!valid));
    editor.querySelector("#marketingTaskDueError").hidden = valid;
  }
}

function handleMarketingTaskChange(event) {
  const input = event.target.closest('[data-marketing-task-field="dueDate"]');
  if (!input) return;
  const task = marketingTaskDraft(input.dataset.taskId);
  if (!task) return;
  task.dueDate = input.value;
  renderMarketingTasksEditor();
}

function validateMarketingTaskDrafts() {
  const invalidTask = activeMarketingTaskDrafts.find((task) => !taskEditorCanSave(task.title, task.dueDate));
  if (!invalidTask) return true;
  activeMarketingExpandedTaskId = invalidTask.id;
  renderMarketingTasksEditor();
  window.setTimeout(() => {
    const field = !invalidTask.title.trim() ? "title" : "dueDate";
    const input = el.marketingTaskList.querySelector(`[data-marketing-task-field="${field}"][data-task-id="${CSS.escape(invalidTask.id)}"]`);
    if (!input) return;
    input.setCustomValidity(field === "title" ? "Informe o título da tarefa." : "Defina o prazo para criar a tarefa.");
    input.reportValidity();
  }, 0);
  return false;
}

function marketingSelectOptions(options, selected, placeholder) {
  return `<option value="">${escapeHtml(placeholder)}</option>${options.map((option) => `<option value="${escapeAttr(option)}" ${option === selected ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}`;
}

function marketingFreeScriptValue(item = {}) {
  if (item.freeScript.trim()) return item.freeScript;
  return [
    item.hook && `Gancho inicial\n${item.hook}`,
    item.problem && `Problema\n${item.problem}`,
    item.explanation && `Explicação\n${item.explanation}`,
    item.conclusion && `Conclusão e chamada para ação\n${item.conclusion}`,
  ].filter(Boolean).join("\n\n");
}

function renderMarketingDialogHistory(item, existing) {
  el.marketingHistorySection.hidden = !existing;
  if (!existing) {
    el.marketingDialogHistorySummary.innerHTML = "";
    el.marketingHistoryList.innerHTML = "";
    setMarketingHistoryExpanded(true);
    return;
  }
  el.marketingDialogHistorySummary.innerHTML = `
    <span>Criado por <strong>${escapeHtml(ownerName(item.createdBy))}</strong></span>
    <span>${escapeHtml(formatDateTime(item.createdAt))}</span>
  `;
  const entries = [...item.history].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  el.marketingHistoryList.innerHTML = entries.length ? entries.map((entry) => `
    <article>
      <span class="marketing-history-marker"></span>
      <div><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(ownerName(entry.userId))} • ${escapeHtml(formatDateTime(entry.createdAt))}</small>${entry.details.length ? `<p>${entry.details.map(escapeHtml).join(" · ")}</p>` : ""}</div>
    </article>
  `).join("") : `<p class="empty-state compact">Nenhuma alteração posterior ao cadastro.</p>`;
  setMarketingHistoryExpanded(activeMarketingHistoryExpanded);
}

function setMarketingHistoryExpanded(expanded) {
  activeMarketingHistoryExpanded = Boolean(expanded);
  if (!el.marketingHistoryList || !el.toggleMarketingHistoryButton) return;
  el.marketingHistoryList.hidden = !activeMarketingHistoryExpanded;
  const actionLabel = activeMarketingHistoryExpanded ? "Ocultar linha do tempo" : "Mostrar linha do tempo";
  el.toggleMarketingHistoryButton.setAttribute("aria-label", actionLabel);
  el.toggleMarketingHistoryButton.setAttribute("title", actionLabel);
  el.toggleMarketingHistoryButton.setAttribute("aria-expanded", String(activeMarketingHistoryExpanded));
  el.toggleMarketingHistoryButton.innerHTML = `<i data-lucide="chevron-${activeMarketingHistoryExpanded ? "up" : "down"}"></i>`;
  refreshIcons();
}

function collectMarketingForm() {
  const existing = activeMarketingItemId ? state.marketingItems.find((item) => item.id === activeMarketingItemId) : null;
  const linked = parseLinkedClientValue(el.marketingClientInput.value);
  const hasClient = Boolean(el.marketingClientInput.value);
  const objective = document.querySelector('input[name="marketingObjective"]:checked')?.value || "";
  return normalizeMarketingItem({
    ...(existing || {}),
    id: existing?.id || id(),
    kind: activeMarketingDraftKind,
    title: el.marketingTitleInput.value.trim(),
    description: el.marketingDescriptionInput.value.trim(),
    pillar: el.marketingPillarInput.value.trim(),
    format: el.marketingFormatInput.value,
    channels: selectedMarketingChannels(),
    objective,
    clientId: hasClient ? linked.id : "",
    clientSource: hasClient ? linked.source : "inss",
    ownerId: el.marketingOwnerInput.value,
    status: activeMarketingDraftKind === "idea" ? "Ideia" : el.marketingContentStatusInput.value,
    priority: el.marketingPriorityInput.value,
    productionDate: el.marketingProductionDateInput.value,
    publishDate: el.marketingPublishDateInput.value,
    publishTime: el.marketingPublishTimeInput.value,
    scriptMode: "free",
    freeScript: el.marketingFreeScriptInput.value.trim(),
    caption: el.marketingCaptionInput.value.trim(),
    assetLink: el.marketingAssetLinkInput.value.trim(),
    createdBy: existing?.createdBy || currentUser.id,
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedBy: currentUser.id,
    updatedAt: new Date().toISOString(),
  });
}

function saveMarketingItem({ draft = false } = {}) {
  if (!validateMarketingTaskDrafts()) return;
  if (!el.marketingForm.reportValidity()) return;
  const existing = activeMarketingItemId ? state.marketingItems.find((item) => item.id === activeMarketingItemId) : null;
  const item = collectMarketingForm();
  if (draft && item.kind === "content") item.status = "Planejado";
  const changes = existing ? marketingChangeDetails(existing, item) : [];
  const historyEntry = marketingHistoryEntry(
    existing ? (item.kind === "idea" ? "Ideia atualizada" : "Conteúdo atualizado") : (item.kind === "idea" ? "Ideia criada" : "Conteúdo criado"),
    existing ? changes : [item.status === "Ideia" ? "Registrada no banco de ideias." : `Etapa inicial: ${item.status}.`],
  );
  item.history = [historyEntry, ...(existing?.history || [])].slice(0, MARKETING_MAX_HISTORY);

  if (existing) {
    state.marketingItems = state.marketingItems.map((candidate) => candidate.id === item.id ? item : candidate);
  } else {
    state.marketingItems.unshift(item);
  }
  syncMarketingTasks(item);
  recordActivity(
    "marketing",
    `${existing ? "Atualizou" : "Criou"} ${item.kind === "idea" ? "ideia" : "conteúdo"}: ${item.title}.`,
    changes.join("\n") || `${marketingChannelLabel(item) || "Canal não definido"} • ${item.status}.`,
    marketingActivityOptions(item),
  );
  saveState();
  closeMarketingDialog();
  renderMarketing();
  renderTaskCenter();
  renderUpdates();
}

function marketingHistoryEntry(title, details = []) {
  return normalizeHistoryEntry({
    id: id(),
    title,
    details: details.filter(Boolean),
    userId: currentUser.id,
    type: "automatic",
    createdAt: new Date().toISOString(),
    updatedAt: null,
  });
}

function marketingChangeDetails(previous, next) {
  const labels = {
    title: "Título",
    description: "Descrição",
    pillar: "Tema ou pilar",
    format: "Formato",
    channels: "Canais",
    objective: "Objetivo",
    ownerId: "Responsável",
    status: "Etapa",
    priority: "Prioridade",
    productionDate: "Data de produção",
    publishDate: "Data da postagem",
    publishTime: "Horário",
    clientId: "Cliente vinculado",
  };
  const changes = Object.entries(labels).flatMap(([field, label]) => {
    const previousValue = field === "channels" ? normalizeMarketingChannels(previous) : previous[field];
    const nextValue = field === "channels" ? normalizeMarketingChannels(next) : next[field];
    if (JSON.stringify(previousValue || "") === JSON.stringify(nextValue || "")) return [];
    let before = previous[field] || "vazio";
    let after = next[field] || "vazio";
    if (field === "channels") {
      before = normalizeMarketingChannels(previous).join(", ") || "Nenhum canal";
      after = normalizeMarketingChannels(next).join(", ") || "Nenhum canal";
    }
    if (field === "ownerId") {
      before = previous[field] ? ownerName(previous[field]) : "Sem responsável";
      after = next[field] ? ownerName(next[field]) : "Sem responsável";
    }
    if (field === "clientId") {
      before = previous[field] ? findLinkedClientRecord(previous[field], previous.clientSource)?.clientName || "Cliente removido" : "Sem cliente";
      after = next[field] ? findLinkedClientRecord(next[field], next.clientSource)?.clientName || "Cliente removido" : "Sem cliente";
    }
    if (["productionDate", "publishDate"].includes(field)) {
      before = previous[field] ? formatDate(previous[field]) : "Sem data";
      after = next[field] ? formatDate(next[field]) : "Sem data";
    }
    return [`${label}: ${before} -> ${after}.`];
  });
  const longTextFields = ["hook", "problem", "explanation", "conclusion", "freeScript", "caption", "assetLink"];
  if (longTextFields.some((field) => String(previous[field] || "") !== String(next[field] || ""))) {
    changes.push("Roteiro ou dados de publicação atualizados.");
  }
  return changes.length ? changes : ["Registro revisado sem alteração nos campos principais."];
}

function marketingActivityOptions(item) {
  const linked = item.clientId ? findLinkedClientRecord(item.clientId, item.clientSource) : null;
  return {
    marketingItemId: item.id,
    ownerId: item.ownerId,
    clientId: item.clientId,
    clientSource: item.clientSource,
    clientName: linked?.clientName || "",
    dueDate: item.publishDate || item.productionDate,
    taskPriority: item.priority,
  };
}

function syncMarketingTasks(item) {
  if (item.kind !== "content") return;
  const linkedTasks = state.internalTasks.filter((task) => task.marketingItemId === item.id || (item.taskId && task.id === item.taskId));
  const linkedById = new Map(linkedTasks.map((task) => [task.id, task]));
  const draftIds = new Set(activeMarketingTaskDrafts.map((task) => task.id));
  const removedTasks = linkedTasks.filter((task) => !draftIds.has(task.id));

  removedTasks.forEach((task) => {
    recordActivity("task", `Removeu tarefa de marketing: ${task.title || "Tarefa sem título"}.`, `Conteúdo: ${item.title}.`, taskActivityOptions(task, {
      internalTaskId: task.id,
      marketingItemId: item.id,
    }));
  });
  if (removedTasks.length) {
    const removedIds = new Set(removedTasks.map((task) => task.id));
    state.internalTasks = state.internalTasks.filter((task) => !removedIds.has(task.id));
  }

  const createdTasks = [];
  activeMarketingTaskDrafts.forEach((draft) => {
    const existingTask = linkedById.get(draft.id) || null;
    const nextTask = normalizeInternalTask({
      ...(existingTask || {}),
      ...draft,
      title: draft.title.trim(),
      description: draft.description.trim(),
      followUpNotes: draft.followUpNotes.trim(),
      marketingItemId: item.id,
      createdBy: existingTask?.createdBy || draft.createdBy || currentUser.id,
      createdAt: existingTask?.createdAt || draft.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    if (existingTask) {
      const trackedFields = ["title", "description", "followUpNotes", "ownerId", "dueDate", "status", "priority", "visibility", "marketingItemId"];
      const before = JSON.stringify(trackedFields.map((field) => existingTask[field] || ""));
      const after = JSON.stringify(trackedFields.map((field) => nextTask[field] || ""));
      Object.assign(existingTask, nextTask, { updatedAt: before === after ? existingTask.updatedAt : nextTask.updatedAt });
      if (before !== after) {
        recordActivity("task", `Atualizou tarefa de marketing: ${nextTask.title}.`, `Conteúdo: ${item.title}.`, taskActivityOptions(nextTask, {
          internalTaskId: nextTask.id,
          marketingItemId: item.id,
        }));
      }
      return;
    }
    createdTasks.push(nextTask);
    recordActivity("task", `Criou tarefa de marketing: ${nextTask.title}.`, nextTask.description, taskActivityOptions(nextTask, {
      internalTaskId: nextTask.id,
      marketingItemId: item.id,
    }));
  });
  if (createdTasks.length) state.internalTasks.unshift(...createdTasks);
  item.taskId = activeMarketingTaskDrafts[0]?.id || "";
}

function updateMarketingStatus(itemId, status) {
  const item = state.marketingItems.find((candidate) => candidate.id === itemId);
  const nextStatus = normalizeSelectValue(status, MARKETING_CONTENT_STATUSES);
  if (!item || item.kind !== "content" || !nextStatus || item.status === nextStatus) return;
  const previousStatus = item.status;
  item.status = nextStatus;
  item.updatedAt = new Date().toISOString();
  item.updatedBy = currentUser.id;
  item.history = [marketingHistoryEntry("Etapa atualizada", [`Etapa: ${previousStatus} -> ${nextStatus}.`]), ...(item.history || [])].slice(0, MARKETING_MAX_HISTORY);
  recordActivity("marketing", `Atualizou conteúdo: ${item.title}.`, `Etapa: ${previousStatus} -> ${nextStatus}.`, marketingActivityOptions(item));
  saveState();
  renderMarketing();
  renderTaskCenter();
  renderUpdates();
}

function convertMarketingIdea(itemId) {
  const item = state.marketingItems.find((candidate) => candidate.id === itemId && candidate.kind === "idea");
  if (!item) return;
  item.kind = "content";
  item.status = "Planejado";
  item.ownerId = item.ownerId || currentUser.id;
  item.updatedAt = new Date().toISOString();
  item.updatedBy = currentUser.id;
  item.history = [marketingHistoryEntry("Ideia transformada em conteúdo", ["Etapa inicial: Planejado."]), ...(item.history || [])].slice(0, MARKETING_MAX_HISTORY);
  recordActivity("marketing", `Transformou ideia em conteúdo: ${item.title}.`, "Etapa inicial: Planejado.", marketingActivityOptions(item));
  saveState();
  renderMarketing();
  renderUpdates();
  openMarketingDialog(item.id);
}

function deleteMarketingItem() {
  if (currentUser.role !== "admin" || !activeMarketingItemId) return;
  const item = state.marketingItems.find((candidate) => candidate.id === activeMarketingItemId);
  if (!item || !window.confirm(`Excluir ${item.kind === "idea" ? "a ideia" : "o conteúdo"} “${item.title}”?`)) return;
  state.internalTasks.forEach((task) => {
    if (task.marketingItemId === item.id || (item.taskId && task.id === item.taskId)) task.marketingItemId = "";
  });
  state.marketingItems = state.marketingItems.filter((candidate) => candidate.id !== item.id);
  recordActivity("marketing", `Excluiu ${item.kind === "idea" ? "ideia" : "conteúdo"}: ${item.title}.`, "", marketingActivityOptions(item));
  saveState();
  closeMarketingDialog();
  renderMarketing();
  renderTaskCenter();
  renderUpdates();
}

function closeMarketingDialog() {
  activeMarketingItemId = "";
  activeMarketingTaskDrafts = [];
  activeMarketingExpandedTaskId = "";
  activeMarketingTaskNoteIds = new Set();
  if (el.marketingDialog.open) el.marketingDialog.close();
}

function renderTaskCenter() {
  if (el.tasksEyebrow) {
    const currentDateLabel = new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    }).format(new Date());
    el.tasksEyebrow.textContent = `Operação · ${currentDateLabel}`;
  }
  renderTaskOwnerFilter();
  renderTaskClientFilter();
  renderTaskQuickFilters();
  const items = taskCenterItems();
  const filtered = filterTaskCenterItems(items);
  const overdue = tasksOverdueBeforeCurrentWeek(filtered);
  renderTaskOverview(filtered, items);
  renderTaskPeriodControls(overdue.length);

  renderTaskCalendar(filtered);
  renderOverdueTaskBlock(overdue);
  bindTaskCenterActions();
  renderTaskNavSignals();
  refreshIcons();
}

function renderTaskNavSignals() {
  if (!currentUser || !el.tasksTodayBadge || !el.tasksNewBadge) return;
  const todayItems = taskCenterItems().filter(
    (item) => item.urgency === "today" && taskSignalOwner(item.ownerId) && (item.kind.includes("Tarefa") || item.kind === "Prazo")
  );
  const newTaskActivities = unreadNewTaskActivities();

  setTaskNavBadge(el.tasksTodayBadge, todayItems.length, `${todayItems.length} tarefa(s) ou prazo(s) para hoje`);
  setTaskNavBadge(el.tasksNewBadge, newTaskActivities.length, `${newTaskActivities.length} nova(s) tarefa(s)`);
}

function setTaskNavBadge(badge, count, title) {
  badge.hidden = !count;
  badge.textContent = count > 99 ? "99+" : String(count);
  badge.title = title;
}

function taskSignalOwner(ownerId) {
  return ownerId === fixedUserIds.mayssa || ownerId === fixedUserIds.contato;
}

function unreadNewTaskActivities() {
  return visibleActivitiesForCurrentUser().filter((activity) => !activityIsRead(activity) && isNewTaskActivity(activity));
}

function isNewTaskActivity(activity) {
  return activity.type === "task" && normalize(activity.title).startsWith("criou tarefa");
}

function renderUpdates() {
  if (!currentUser || !el.updatesList) return;
  renderUpdatesUserFilter();
  renderUpdatesImportantFilter();
  const visibleActivities = visibleActivitiesForCurrentUser();
  const unreadCount = visibleActivities.filter((activity) => !activityIsRead(activity)).length;
  el.updatesUnreadBadge.hidden = !unreadCount;
  el.updatesUnreadBadge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  renderUpdatesReadFilter(unreadCount);
  renderUpdatesSummary(visibleActivities);

  const query = normalize(el.updatesSearchInput.value);
  const readFilter = el.updatesReadFilter.value;
  const periodFilter = el.updatesPeriodFilter.value;
  const actorId = el.updatesUserFilter.value;
  const type = el.updatesTypeFilter.value;
  const activities = visibleActivities
    .filter((activity) => {
      const displayType = updateActivityCategory(activity);
      const haystack = normalize([
        activity.title,
        activity.detail,
        activity.clientName,
        ownerName(activity.actorId),
        ownerName(activity.ownerId),
        activityTypeLabel(displayType),
      ].join(" "));
      return (
        (!query || haystack.includes(query)) &&
        (!readFilter || !activityIsRead(activity)) &&
        matchesActivityPeriod(activity, periodFilter) &&
        (!actorId || activity.actorId === actorId) &&
        (!type || displayType === type) &&
        (!updatesImportantOnly || activityIsImportant(activity))
      );
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const feedActivities = compactUpdateActivitiesForFeed(activities);
  el.updatesList.innerHTML = feedActivities.length
    ? groupedActivitiesByDay(feedActivities)
        .map(([day, dayActivities]) => updateDayGroup(day, dayActivities))
        .join("")
    : `<p class="empty-state">Nenhuma atualização encontrada.</p>`;
  renderUpdatesAside(visibleActivities, activities);

  el.updatesSummary.querySelectorAll("[data-update-type]").forEach((button) => {
    button.addEventListener("click", () => {
      el.updatesTypeFilter.value = button.dataset.updateType || "";
      renderUpdates();
    });
  });

  document.querySelectorAll("[data-open-update-client]").forEach((button) => {
    button.addEventListener("click", () => {
      markActivitiesRead(updateControlActivityIds(button), false);
      openLinkedClientRecord(button.dataset.openUpdateClient, button.dataset.clientSource || "inss");
      renderUpdates();
    });
  });
  document.querySelectorAll("[data-mark-activity-read]").forEach((button) => {
    button.addEventListener("click", () => markActivitiesRead(updateControlActivityIds(button)));
  });
  document.querySelectorAll("[data-toggle-update-details]").forEach((button) => {
    button.addEventListener("click", () => {
      const activityId = button.dataset.toggleUpdateDetails;
      markActivitiesRead(updateControlActivityIds(button), false);
      if (expandedUpdateIds.has(activityId)) expandedUpdateIds.delete(activityId);
      else expandedUpdateIds.add(activityId);
      renderUpdates();
    });
  });
  document.querySelectorAll("[data-toggle-update-day]").forEach((button) => {
    button.addEventListener("click", () => {
      const day = button.dataset.toggleUpdateDay;
      if (isDefaultOpenUpdateDay(day)) {
        if (collapsedUpdateDays.has(day)) collapsedUpdateDays.delete(day);
        else collapsedUpdateDays.add(day);
      } else if (expandedPastUpdateDays.has(day)) {
        expandedPastUpdateDays.delete(day);
      } else {
        expandedPastUpdateDays.add(day);
      }
      renderUpdates();
    });
  });
  document.querySelectorAll("[data-open-update-marketing]").forEach((button) => {
    button.addEventListener("click", () => {
      markActivitiesRead(updateControlActivityIds(button), false);
      switchSection("marketingSection");
      openMarketingDialog(button.dataset.openUpdateMarketing);
      renderUpdates();
    });
  });
  document.querySelectorAll("[data-show-important-updates]").forEach((button) => {
    button.addEventListener("click", () => {
      updatesImportantOnly = true;
      renderUpdates();
    });
  });
  refreshIcons();
}

function renderUpdatesReadFilter(unreadCount) {
  if (!el.updatesReadFilter) return;
  const active = el.updatesReadFilter.value === "unread";
  el.updatesReadFilter.classList.toggle("active", active);
  el.updatesReadFilter.setAttribute("aria-pressed", String(active));
  el.updatesReadFilter.innerHTML = `Não lidas <span class="updates-filter-count">${unreadCount > 99 ? "99+" : unreadCount}</span>`;
}

function renderUpdatesSummary(activities) {
  if (!el.updatesSummary) return;
  const selectedType = el.updatesTypeFilter.value;
  const options = [{ value: "", label: "Todos" }, ...updateActivityTypeOptions()];
  el.updatesSummary.innerHTML = options.map((option) => {
    const count = activities
      .filter((activity) => !option.value || updateActivityCategory(activity) === option.value)
      .reduce((total, activity) => total + updateActivityWeight(activity), 0);
    const active = selectedType === option.value;
    return `
      <button class="updates-type-tab ${active ? "active" : ""}" type="button" data-update-type="${escapeAttr(option.value)}" aria-pressed="${active}">
        ${escapeHtml(option.label)} <span>${count}</span>
      </button>
    `;
  }).join("");
}

function renderUpdatesAside(allActivities) {
  if (!el.updatesAside) return;
  const todayActivities = allActivities.filter((activity) => matchesActivityPeriod(activity, "today"));
  const todayTotal = todayActivities.reduce((total, activity) => total + updateActivityWeight(activity), 0);
  const todayRows = updateActivityTypeOptions()
    .map((option) => ({
      ...option,
      value: todayActivities
        .filter((activity) => updateActivityCategory(activity) === option.value)
        .reduce((total, activity) => total + updateActivityWeight(activity), 0),
    }))
    .filter((row) => row.value)
    .sort((a, b) => b.value - a.value);
  const peopleMap = todayActivities.reduce((map, activity) => {
    const name = ownerName(activity.actorId) || "Equipe";
    map.set(name, (map.get(name) || 0) + updateActivityWeight(activity));
    return map;
  }, new Map());
  const todayPeople = [...peopleMap.entries()]
    .map(([name, value]) => ({ name, value, initial: name.slice(0, 1).toUpperCase() }))
    .sort((a, b) => b.value - a.value);
  const importantActivities = allActivities
    .filter(activityIsImportant)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);
  const importantCount = allActivities.filter(activityIsImportant).length;

  el.updatesAside.innerHTML = `
    <section class="updates-side-card updates-today-card">
      <header class="updates-today-header">
        <div>
          <p>Resumo de hoje</p>
          <strong>${todayTotal}</strong>
        </div>
        <span>${todayTotal === 1 ? "atualização" : "atualizações"}</span>
      </header>
      <div class="updates-summary-bars">
        ${todayRows.map((row) => renderUpdatesSideRow(row, todayTotal)).join("")}
      </div>
      <div class="updates-summary-people">
        ${todayPeople.map((person) => `<span><i>${escapeHtml(person.initial)}</i>${escapeHtml(person.name)} · ${person.value}</span>`).join("")}
      </div>
    </section>
    <section class="updates-side-card updates-priority-card">
      <header class="updates-priority-header">
        <div>
          <p>Prioridade</p>
          <h3>Importantes</h3>
        </div>
        <span>${importantCount}</span>
      </header>
      <div class="updates-important-list">
        ${
          importantActivities.length
            ? importantActivities.map(renderUpdatesImportantItem).join("")
            : `<p class="updates-side-empty">Nenhuma atualização importante no momento.</p>`
        }
      </div>
    </section>
  `;
}

function renderUpdatesSideRow(row, total) {
  const percentage = privacyModeEnabled
    ? privacyVisualPercent(`updates-summary:${row.label}`, 18, 88)
    : Math.max(0, Math.min(100, (row.value / Math.max(1, total)) * 100));
  return `
    <div class="updates-summary-bar">
      <div>
        <span>${escapeHtml(row.label)}</span>
        <strong>${row.value}</strong>
      </div>
      <span class="updates-summary-track"><i style="width: ${percentage.toFixed(2)}%"></i></span>
    </div>
  `;
}

function updateActivityTypeOptions() {
  return [
    { value: "client", label: "Cliente" },
    { value: "note", label: "Anotação" },
    { value: "monthly", label: "Mensal" },
    { value: "task", label: "Tarefa" },
    { value: "deadline", label: "Prazo" },
    { value: "marketing", label: "Marketing" },
  ];
}

function updateActivityCategory(activity = {}) {
  const type = activityDisplayType(activity);
  if (["status", "history", "finance", "guidance", "sync"].includes(type)) return "client";
  if (type === "meeting") return "task";
  return type;
}

function updateActivityWeight(activity = {}) {
  const explicitCount = Number(activity.groupCount || activity.changeCount || activity.count || 0);
  if (Number.isFinite(explicitCount) && explicitCount > 1) return Math.floor(explicitCount);
  const category = updateActivityCategory(activity);
  if (category === "monthly") return 1;
  if (category !== "client") return 1;
  return Math.max(1, activityDetailLines(activity).length);
}

function updateActivityAction(activity = {}) {
  const firstWord = String(activity.title || "Atualizou").trim().split(/\s+/u)[0].replace(/[^\p{L}-]/gu, "");
  return firstWord || "Atualizou";
}

function updateActivityWhenLabel(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "data não informada";
  const key = activityDayKey(date);
  const today = activityDayKey(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = activityDayKey(yesterdayDate);
  const dayLabel = key === today ? "hoje" : key === yesterday ? "ontem" : formatDate(key);
  return `${dayLabel}, ${activityTimeLabel(dateValue)}`;
}

function updateActivityBatchSummary(activity = {}) {
  const count = updateActivityWeight(activity);
  if (count <= 1) return "";
  if (updateActivityCategory(activity) === "monthly") {
    const months = (activity._groupActivities || [activity])
      .flatMap((item) => String(item.detail || "").match(/\b\d{4}-\d{2}\b/g) || [])
      .filter((month, index, values) => values.indexOf(month) === index)
      .sort();
    if (months.length > 1) {
      return `${count} competências · ${updateMonthShortLabel(months[0])} a ${updateMonthShortLabel(months.at(-1))}`;
    }
    return `${count} competências atualizadas`;
  }
  return `${count} alterações seguidas agrupadas`;
}

function updateMonthShortLabel(monthKey) {
  const [year, month] = String(monthKey || "").split("-").map(Number);
  if (!year || !month) return String(monthKey || "");
  return new Date(year, month - 1, 1)
    .toLocaleDateString("pt-BR", { month: "short", year: "2-digit" })
    .replace(" de ", "/")
    .replace(".", "");
}

function renderUpdateActivityTitle(activity = {}) {
  const title = String(activity.title || "Atualização");
  const marketingTitle = activity.marketingItemId
    ? state.marketingItems.find((item) => item.id === activity.marketingItemId)?.title || ""
    : "";
  const target = String(activity.clientName || marketingTitle || "").trim();
  if (!target) return escapeHtml(title);
  const index = title.toLocaleLowerCase("pt-BR").indexOf(target.toLocaleLowerCase("pt-BR"));
  if (index < 0) return escapeHtml(title);
  return `${escapeHtml(title.slice(0, index))}<strong>${escapeHtml(title.slice(index, index + target.length))}</strong>${escapeHtml(title.slice(index + target.length))}`;
}

function renderUpdatesImportantItem(activity) {
  const displayType = updateActivityCategory(activity);
  const title = activity.clientName || activity.title || "Atualização";
  const reason = activityImportanceReason(activity);
  const meta = `${updateActivityAction(activity)} por ${ownerName(activity.actorId)} · ${updateActivityWhenLabel(activity.createdAt)}`;
  const content = `
    <strong>${escapeHtml(title)}</strong>
    <span>${escapeHtml(reason || activityTypeLabel(displayType))}</span>
    <small>${escapeHtml(meta)}</small>
  `;
  if (activity.clientId) {
    return `
      <button class="updates-important-item update-type-${displayType}" type="button" data-open-update-client="${escapeAttr(activity.clientId)}" data-client-source="${escapeAttr(activity.clientSource || "inss")}" data-activity-id="${escapeAttr(activity.id)}">
        ${content}
      </button>
    `;
  }
  if (activity.marketingItemId) {
    return `
      <button class="updates-important-item update-type-${displayType}" type="button" data-open-update-marketing="${escapeAttr(activity.marketingItemId)}" data-activity-id="${escapeAttr(activity.id)}">
        ${content}
      </button>
    `;
  }
  return `<div class="updates-important-item update-type-${displayType}">${content}</div>`;
}

function renderUpdatesUserFilter() {
  const selected = el.updatesUserFilter.value;
  el.updatesUserFilter.innerHTML = `<option value="">Todos os usuários</option>${state.users
    .map((user) => `<option value="${user.id}">${escapeHtml(user.name)}</option>`)
    .join("")}`;
  el.updatesUserFilter.value = selected;
}

function renderUpdatesImportantFilter() {
  if (!el.updatesImportantFilterButton) return;
  el.updatesImportantFilterButton.classList.toggle("active", updatesImportantOnly);
  el.updatesImportantFilterButton.setAttribute("aria-pressed", String(updatesImportantOnly));
}

function visibleActivitiesForCurrentUser() {
  const stored = (state.activities || [])
    .filter(activityIsWithinRetention)
    .filter((activity) => activity.visibility !== "admin" || currentUser.role === "admin");
  return activeSyncIssue ? [activeSyncIssue, ...stored] : stored;
}

function activityIsRead(activity) {
  return (activity.readBy || []).includes(currentUser.id);
}

function markActivityRead(activityId, shouldRender = true) {
  markActivitiesRead([activityId], shouldRender);
}

function markActivitiesRead(activityIds, shouldRender = true) {
  const ids = [...new Set((activityIds || []).filter(Boolean))];
  const changedIds = [];
  ids.forEach((activityId) => {
    const activity = state.activities.find((item) => item.id === activityId);
    if (!activity || activityIsRead(activity)) return;
    activity.readBy = [...new Set([...(activity.readBy || []), currentUser.id])];
    changedIds.push(activityId);
  });
  if (!changedIds.length) return;
  window.ReduzSimCloud
    ?.markActivitiesRead(changedIds)
    .then(() => updateActivityReadBaseline(changedIds))
    .catch(showSyncError);
  if (!shouldRender) return;
  renderTaskNavSignals();
  renderUpdates();
}

function updateControlActivityIds(control) {
  const raw = control?.dataset?.activityIds
    || control?.dataset?.activityId
    || control?.dataset?.markActivityRead
    || control?.dataset?.toggleUpdateDetails
    || "";
  return String(raw).split(",").map((value) => value.trim()).filter(Boolean);
}

function markAllActivitiesRead() {
  const activities = visibleActivitiesForCurrentUser();
  activities.forEach((activity) => {
    activity.readBy = [...new Set([...(activity.readBy || []), currentUser.id])];
  });
  window.ReduzSimCloud
    ?.markAllActivitiesRead()
    .then(() => updateActivityReadBaseline(activities.map((activity) => activity.id)))
    .catch(showSyncError);
  renderTaskNavSignals();
  renderUpdates();
}

function updateActivityReadBaseline(activityIds) {
  if (!lastCloudStateJson || !currentUser) return;
  try {
    const baseline = JSON.parse(lastCloudStateJson);
    const ids = new Set(activityIds.map(String));
    (baseline.activities || []).forEach((activity) => {
      if (!ids.has(String(activity.id))) return;
      activity.readBy = [...new Set([...(activity.readBy || []), currentUser.id])];
    });
    lastCloudStateJson = JSON.stringify(baseline);
  } catch (error) {
    console.error("Unable to update activity read baseline", error);
  }
}

function guidanceStages() {
  return ["Cliente", "Documentos", "Mensal", "Guia", "CND", "Receita", "Financeiro", "Engenharia", "Regularização", "Outro"];
}

function guidanceStatusValues() {
  return ["Publicada", "Rascunho", "Arquivada"];
}

function renderGuidance() {
  if (!currentUser || !el.guidanceLibrary) return;
  renderGuidanceStageFilter();
  renderGuidanceStatusFilter();
  renderGuidancePendingPanel();
  renderGuidanceLibrary();
}

function renderGuidanceStageFilter() {
  const selected = el.guidanceStageFilter.value;
  el.guidanceStageFilter.innerHTML = `<option value="">Todas as etapas</option>${guidanceStages()
    .map((stage) => `<option value="${escapeAttr(stage)}">${escapeHtml(stage)}</option>`)
    .join("")}`;
  el.guidanceStageFilter.value = selected;
}

function renderGuidanceStatusFilter() {
  const selected = el.guidanceStatusFilter.value;
  el.guidanceStatusFilter.hidden = currentUser.role !== "admin";
  el.guidanceStatusFilter.parentElement?.classList.toggle("has-status-filter", currentUser.role === "admin");
  el.guidanceStatusFilter.innerHTML = `<option value="">Ativas</option>${guidanceStatusValues()
    .map((status) => `<option value="${escapeAttr(status)}">${escapeHtml(status)}</option>`)
    .join("")}`;
  el.guidanceStatusFilter.value = ["", ...guidanceStatusValues()].includes(selected) ? selected : "";
}

function renderGuidancePendingPanel() {
  const pending = guidancePendingQuestions();
  const allPending = (state.guidanceQuestions || []).filter((question) => question.status === "Pendente");
  const mismatchPending = allPending.filter((question) => question.rejectedGuidanceId).length;
  const topGuidance = mostUsedGuidanceItem();
  const topRejectedGuidance = mostRejectedGuidanceItem();
  if (!pending.length) {
    el.guidancePendingPanel.innerHTML =
      currentUser.role === "admin"
        ? `
          <div class="guidance-insights">
            ${guidanceInsight("Pendentes", allPending.length)}
            ${guidanceInsight("Não era isso", mismatchPending)}
            ${guidanceInsight("Mais consultada", topGuidance ? `${topGuidance.title} (${topGuidance.usageCount})` : "Sem consultas")}
            ${guidanceInsight("Mais rejeitada", topRejectedGuidance ? `${topRejectedGuidance.title} (${topRejectedGuidance.mismatchCount})` : "Sem rejeições")}
          </div>
          <p class="empty-state compact">Nenhuma dúvida pendente de orientação.</p>
        `
        : "";
    return;
  }

  el.guidancePendingPanel.innerHTML = `
    ${
      currentUser.role === "admin"
        ? `<div class="guidance-insights">
            ${guidanceInsight("Pendentes", allPending.length)}
            ${guidanceInsight("Não era isso", mismatchPending)}
            ${guidanceInsight("Mais consultada", topGuidance ? `${topGuidance.title} (${topGuidance.usageCount})` : "Sem consultas")}
            ${guidanceInsight("Mais rejeitada", topRejectedGuidance ? `${topRejectedGuidance.title} (${topRejectedGuidance.mismatchCount})` : "Sem rejeições")}
          </div>`
        : ""
    }
    <div class="guidance-panel-heading">
      <div>
        <p class="eyebrow">Pendentes de orientação</p>
        <h3>${pending.length} dúvida${pending.length > 1 ? "s" : ""} para transformar em conduta</h3>
      </div>
    </div>
    <div class="guidance-pending-list">
      ${pending.map(renderPendingGuidanceQuestion).join("")}
    </div>
  `;

  document.querySelectorAll("[data-create-guidance-from-question]").forEach((button) => {
    bindGuidanceButton(button, () => openGuidanceDialog(null, button.dataset.createGuidanceFromQuestion));
  });
  document.querySelectorAll("[data-dismiss-guidance-question]").forEach((button) => {
    bindGuidanceButton(button, () => dismissGuidanceQuestion(button.dataset.dismissGuidanceQuestion));
  });
  document.querySelectorAll("[data-attach-guidance-question]").forEach((button) => {
    bindGuidanceButton(button, () => openAttachGuidanceQuestionDialog(button.dataset.attachGuidanceQuestion));
  });
  refreshIcons();
}

function guidanceInsight(label, value) {
  return `<article class="guidance-insight"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></article>`;
}

function mostUsedGuidanceItem() {
  return [...(state.guidanceItems || [])]
    .filter((item) => item.usageCount > 0)
    .sort((a, b) => b.usageCount - a.usageCount)[0];
}

function mostRejectedGuidanceItem() {
  return [...(state.guidanceItems || [])]
    .filter((item) => item.mismatchCount > 0)
    .sort((a, b) => b.mismatchCount - a.mismatchCount)[0];
}

function renderPendingGuidanceQuestion(question) {
  const canManage = currentUser.role === "admin";
  const rejectedGuidance = question.rejectedGuidanceId ? state.guidanceItems.find((item) => item.id === question.rejectedGuidanceId) : null;
  return `
    <article class="guidance-pending-item">
      <div>
        <div class="guidance-meta">
          <span>${escapeHtml(question.stage || "Sem etapa")}</span>
          <span>${escapeHtml(ownerName(question.askedBy))}</span>
          <span>${formatDateTime(question.createdAt)}</span>
        </div>
        <h4>${escapeHtml(question.question)}</h4>
        ${question.clientName ? `<p>Cliente: ${escapeHtml(question.clientName)}</p>` : ""}
        ${rejectedGuidance ? `<p>Não encontrou resposta em: ${escapeHtml(rejectedGuidance.title)}</p>` : ""}
      </div>
      ${
        canManage
          ? `<div class="inline-actions">
              <button class="small-button" type="button" data-create-guidance-from-question="${question.id}"><i data-lucide="plus"></i> Criar orientação</button>
              <button class="small-button" type="button" data-attach-guidance-question="${question.id}"><i data-lucide="link"></i> Adicionar a existente</button>
              <button class="small-button" type="button" data-dismiss-guidance-question="${question.id}"><i data-lucide="check"></i> Resolver sem orientação</button>
            </div>`
          : `<span class="guidance-status">Pendente</span>`
      }
    </article>
  `;
}

function renderGuidanceLibrary() {
  const query = normalize(el.guidanceSearchInput.value);
  const stage = el.guidanceStageFilter.value;
  const statusFilter = currentUser.role === "admin" ? el.guidanceStatusFilter.value : "Publicada";
  const baseForLibrary = guidanceLibraryBaseItems(statusFilter);
  const rankedMatches = query ? guidanceMatches(query, baseForLibrary).filter((match) => match.score >= 8) : [];
  const scoreByGuidanceId = new Map(rankedMatches.map((match) => [match.item.id, match.score]));
  const baseItems = query
    ? rankedMatches.map((match) => match.item)
    : baseForLibrary;
  const items = baseItems
    .filter((item) => !stage || item.stage === stage)
    .sort((a, b) =>
      query
        ? (scoreByGuidanceId.get(b.id) || 0) - (scoreByGuidanceId.get(a.id) || 0)
        : Number(Boolean(b.important)) - Number(Boolean(a.important)) || new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
    );

  el.guidanceLibrary.innerHTML = items.length
    ? items.map(renderGuidanceCard).join("")
    : `<p class="empty-state">Nenhuma orientação cadastrada.</p>`;

  bindGuidanceActions(el.guidanceLibrary);
  refreshIcons();
}

function guidanceLibraryBaseItems(statusFilter = "") {
  const items = currentUser.role === "admin" ? state.guidanceItems : state.guidanceItems.filter((item) => item.status === "Publicada");
  if (currentUser.role !== "admin") return items;
  if (statusFilter) return items.filter((item) => item.status === statusFilter);
  return items.filter((item) => item.status !== "Arquivada");
}

function loadCollapsedGuidanceIds() {
  if (window.ReduzSimDemo?.active) return [];
  try {
    const storedIds = JSON.parse(localStorage.getItem(GUIDANCE_COLLAPSE_KEY) || "[]");
    return Array.isArray(storedIds) ? storedIds.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveCollapsedGuidanceIds() {
  if (window.ReduzSimDemo?.active) return;
  localStorage.setItem(GUIDANCE_COLLAPSE_KEY, JSON.stringify([...collapsedGuidanceIds]));
}

function toggleGuidanceCollapse(guidanceId) {
  if (!guidanceId) return;
  if (collapsedGuidanceIds.has(guidanceId)) {
    collapsedGuidanceIds.delete(guidanceId);
  } else {
    collapsedGuidanceIds.add(guidanceId);
  }
  saveCollapsedGuidanceIds();
  renderGuidanceLibrary();
}

function renderGuidanceCard(item, options = {}) {
  const canManage = currentUser.role === "admin";
  const collapsible = options.collapsible !== false;
  const collapsed = collapsible && collapsedGuidanceIds.has(item.id);
  const headerActions = [
    collapsible
      ? `<button class="small-button guidance-collapse-button" type="button" data-toggle-guidance="${item.id}"><i data-lucide="${collapsed ? "chevron-down" : "chevron-up"}"></i> ${collapsed ? "Expandir" : "Minimizar"}</button>`
      : "",
    canManage && !collapsed
      ? `<button class="small-button" type="button" data-edit-guidance="${item.id}"><i data-lucide="pencil"></i> Editar</button>`
      : "",
    canManage && !collapsed
      ? item.status === "Arquivada"
        ? `<button class="small-button" type="button" data-restore-guidance="${item.id}"><i data-lucide="rotate-ccw"></i> Restaurar</button>`
        : `<button class="small-button" type="button" data-archive-guidance="${item.id}"><i data-lucide="archive"></i> Arquivar</button>`
      : "",
  ].filter(Boolean).join("");

  return `
    <article class="guidance-card ${item.important ? "important" : ""} ${collapsed ? "collapsed" : ""} status-${normalize(item.status)}">
      <header>
        <div>
          ${
            collapsed
              ? ""
              : `<div class="guidance-meta">
                  <span>${escapeHtml(item.stage || "Sem etapa")}</span>
                  <span class="guidance-status-chip status-${normalize(item.status)}">${escapeHtml(item.status)}</span>
                  ${item.important ? `<span>Importante</span>` : ""}
                </div>`
          }
          <h3>${escapeHtml(item.title || "Orientação sem título")}</h3>
        </div>
        ${headerActions ? `<div class="inline-actions guidance-card-actions">${headerActions}</div>` : ""}
      </header>
      <div class="guidance-card-body">
        <section>
          <strong>Situação</strong>
          <p>${escapeHtml(item.situation || "Não informado.")}</p>
        </section>
        <section>
          <strong>Conduta</strong>
          <p>${escapeHtml(item.conduct || "Não informado.")}</p>
        </section>
        <section>
          <strong>Quando chamar Mayssa</strong>
          <p>${escapeHtml(item.whenCallMayssa || "Não informado.")}</p>
        </section>
        <section>
          <strong>Não usar quando</strong>
          <p>${escapeHtml(item.notUseWhen || "Não informado.")}</p>
        </section>
      </div>
      ${item.examples ? `<p class="guidance-keywords"><strong>Exemplos:</strong> ${escapeHtml(item.examples)}</p>` : ""}
      ${item.keywords ? `<p class="guidance-keywords"><strong>Termos:</strong> ${escapeHtml(item.keywords)}</p>` : ""}
      <footer class="guidance-card-footer">
        <span>${item.usageCount || 0} consulta(s)</span>
        <span>${item.mismatchCount || 0} rejeição(ões)</span>
        <span>${(item.versions || []).length} versão(ões)</span>
      </footer>
    </article>
  `;
}

function answerGuidanceQuestion() {
  const question = el.guidanceQuestionInput.value.trim();
  if (!question) {
    el.guidanceAnswer.innerHTML = `<p class="empty-state compact">Digite uma dúvida para buscar nas orientações.</p>`;
    return;
  }

  const matches = guidanceMatches(question);
  const candidates = matches.filter((match) => match.score >= 10).slice(0, 3);
  el.guidanceAnswer.dataset.currentQuestion = question;
  if (!candidates.length) {
    el.guidanceAnswer.innerHTML = guidanceNoAnswerTemplate();
    bindGuidanceNoAnswerButton(question);
    refreshIcons();
    return;
  }
  registerGuidanceUsage(candidates[0].item.id);

  el.guidanceAnswer.innerHTML = `
    <div class="guidance-results">
      ${candidates.map((match, index) => renderGuidanceMatch(match, index)).join("")}
    </div>
  `;
  bindGuidanceActions(el.guidanceAnswer);
  refreshIcons();
}

function registerGuidanceUsage(guidanceId) {
  const guidance = state.guidanceItems.find((item) => item.id === guidanceId);
  if (!guidance) return;
  guidance.usageCount = (guidance.usageCount || 0) + 1;
  guidance.updatedAt = guidance.updatedAt || new Date().toISOString();
  saveState();
}

function renderGuidanceMatch(match, index) {
  const item = match.item;
  const confidenceClass = guidanceConfidenceClass(match.score);
  return `
    <article class="guidance-answer-card ${index === 0 ? "best" : ""} ${confidenceClass}">
      <div class="guidance-answer-top">
        <span>${index === 0 ? "Melhor orientação encontrada" : "Orientação parecida"}</span>
        <strong>${guidanceConfidenceLabel(match.score)}</strong>
      </div>
      ${confidenceClass === "confidence-low" ? `<p class="guidance-match-note">Correspondência baixa. Confira com cuidado; se não for isso, registre como pendência.</p>` : ""}
      ${renderGuidanceCard(item, { collapsible: false })}
      <div class="guidance-result-actions">
        <button class="small-button" type="button" data-register-guidance-mismatch="${item.id}"><i data-lucide="message-circle-question"></i> Não era isso</button>
      </div>
    </article>
  `;
}

function guidanceNoAnswerTemplate() {
  return `
    <article class="guidance-no-answer">
      <h3>Nenhuma orientação segura encontrada.</h3>
      <p>Registre essa dúvida como pendente para a Mayssa transformar em orientação depois.</p>
      <div class="guidance-mini-form">
        <select id="pendingGuidanceStage">
          <option value="">Etapa, se souber</option>
          ${guidanceStages().map((stage) => `<option value="${escapeAttr(stage)}">${escapeHtml(stage)}</option>`).join("")}
        </select>
        <input id="pendingGuidanceClient" type="text" placeholder="Cliente relacionado, se houver" />
        <button id="savePendingGuidanceButton" class="primary-button" type="button"><i data-lucide="send"></i> Registrar pendência</button>
      </div>
    </article>
  `;
}

function bindGuidanceNoAnswerButton(question) {
  const button = document.getElementById("savePendingGuidanceButton");
  if (!button) return;
  bindGuidanceButton(button, () => savePendingGuidanceQuestion(question));
}

function bindGuidanceActions(scope = document) {
  scope.querySelectorAll("[data-toggle-guidance]").forEach((button) => {
    bindGuidanceButton(button, () => toggleGuidanceCollapse(button.dataset.toggleGuidance));
  });
  scope.querySelectorAll("[data-edit-guidance]").forEach((button) => {
    bindGuidanceButton(button, () => openGuidanceDialog(button.dataset.editGuidance));
  });
  scope.querySelectorAll("[data-delete-guidance]").forEach((button) => {
    bindGuidanceButton(button, () => archiveGuidanceItem(button.dataset.deleteGuidance));
  });
  scope.querySelectorAll("[data-archive-guidance]").forEach((button) => {
    bindGuidanceButton(button, () => archiveGuidanceItem(button.dataset.archiveGuidance));
  });
  scope.querySelectorAll("[data-restore-guidance]").forEach((button) => {
    bindGuidanceButton(button, () => restoreGuidanceItem(button.dataset.restoreGuidance));
  });
  scope.querySelectorAll("[data-create-guidance-from-question]").forEach((button) => {
    bindGuidanceButton(button, () => openGuidanceDialog(null, button.dataset.createGuidanceFromQuestion));
  });
  scope.querySelectorAll("[data-dismiss-guidance-question]").forEach((button) => {
    bindGuidanceButton(button, () => dismissGuidanceQuestion(button.dataset.dismissGuidanceQuestion));
  });
  scope.querySelectorAll("[data-attach-guidance-question]").forEach((button) => {
    bindGuidanceButton(button, () => openAttachGuidanceQuestionDialog(button.dataset.attachGuidanceQuestion));
  });
  scope.querySelectorAll("[data-register-guidance-mismatch]").forEach((button) => {
    bindGuidanceButton(button, () => registerGuidanceMismatch(button.dataset.registerGuidanceMismatch));
  });
}

function bindGuidanceButton(button, handler) {
  if (button.dataset.guidanceBound === "true") return;
  button.dataset.guidanceBound = "true";
  button.addEventListener("click", handler);
}

function guidanceMatches(question, items = guidancePublishedItems()) {
  const queryTokens = guidanceTokens(question);
  return items
    .map((item) => ({ item, score: guidanceMatchScore(queryTokens, item) }))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
}

function guidancePublishedItems() {
  return state.guidanceItems.filter((item) => item.status === "Publicada");
}

function guidanceMatchScore(queryTokens, item) {
  const titleTokens = guidanceTokens(item.title);
  const keywordTokens = guidanceTokens(item.keywords);
  const exampleTokens = guidanceTokens(item.examples);
  const bodyTokens = guidanceTokens([item.stage, item.situation, item.conduct, item.whenCallMayssa, item.notUseWhen].join(" "));
  const allTokens = new Set([...titleTokens, ...keywordTokens, ...bodyTokens]);
  return queryTokens.reduce((score, token) => {
    if (exampleTokens.includes(token)) return score + 16;
    if (keywordTokens.includes(token)) return score + 14;
    if (titleTokens.includes(token)) return score + 10;
    if (allTokens.has(token)) return score + 5;
    if (guidanceTokenHasPartialMatch(token, exampleTokens)) return score + 10;
    if (guidanceTokenHasPartialMatch(token, keywordTokens)) return score + 8;
    if (guidanceTokenHasPartialMatch(token, titleTokens)) return score + 6;
    if (guidanceTokenHasPartialMatch(token, bodyTokens)) return score + 3;
    return score;
  }, 0);
}

function guidanceTokenHasPartialMatch(token, tokens) {
  if (token.length < 4) return false;
  return tokens.some((candidate) => candidate.length >= 4 && (candidate.startsWith(token) || token.startsWith(candidate)));
}

function guidanceTokens(value) {
  const ignored = new Set(["para", "como", "quando", "cliente", "fazer", "qual", "que", "com", "uma", "por", "dos", "das", "tem", "devo", "deve", "nao", "sim", "isso", "essa", "esse", "estou", "esta"]);
  return normalize(value)
    .split(/[^a-z0-9]+/i)
    .map(canonicalGuidanceToken)
    .filter((token) => token.length > 2 && !ignored.has(token));
}

function canonicalGuidanceToken(token) {
  const aliases = {
    atrasou: "atraso",
    atrasada: "atraso",
    atrasado: "atraso",
    atrasados: "atraso",
    cac: "ecac",
    certidao: "cnd",
    certidoes: "cnd",
    cnds: "cnd",
    documentacao: "documento",
    documentos: "documento",
    darf: "guia",
    darfs: "guia",
    emitiu: "emitir",
    emitida: "emitir",
    emitido: "emitir",
    emitir: "emitir",
    emissao: "emitir",
    expirada: "vencimento",
    expirado: "vencimento",
    expirou: "vencimento",
    guia: "guia",
    guias: "guia",
    pagamento: "pagamento",
    pagamentos: "pagamento",
    pagar: "pagamento",
    pagou: "pagamento",
    paga: "pagamento",
    pago: "pagamento",
    quitar: "pagamento",
    quitou: "pagamento",
    reemissao: "emitir",
    reemitir: "emitir",
    reemitiu: "emitir",
    vencendo: "vencimento",
    vencer: "vencimento",
    venceu: "vencimento",
    vencida: "vencimento",
    vencidas: "vencimento",
    vencido: "vencimento",
    vencidos: "vencimento",
    vencimento: "vencimento",
    vencimentos: "vencimento",
  };
  const clean = aliases[token] || token;
  if (clean.endsWith("s") && clean.length > 4) return clean.slice(0, -1);
  return clean;
}

function guidanceConfidenceLabel(score) {
  if (score >= 55) return "Correspondência alta";
  if (score >= 28) return "Correspondência média";
  return "Correspondência baixa";
}

function guidanceConfidenceClass(score) {
  if (score >= 55) return "confidence-high";
  if (score >= 28) return "confidence-medium";
  return "confidence-low";
}

function savePendingGuidanceQuestion(question, options = {}) {
  const now = new Date().toISOString();
  const stage = options.stage ?? document.getElementById("pendingGuidanceStage")?.value ?? "";
  const clientName = options.clientName ?? document.getElementById("pendingGuidanceClient")?.value.trim() ?? "";
  const rejectedGuidanceId = options.rejectedGuidanceId || "";
  const existing = state.guidanceQuestions.find(
    (item) => item.status === "Pendente" && item.askedBy === currentUser.id && normalize(item.question) === normalize(question)
  );
  if (existing) {
    existing.stage = stage || existing.stage;
    existing.clientName = clientName || existing.clientName;
    existing.rejectedGuidanceId = rejectedGuidanceId || existing.rejectedGuidanceId;
    existing.rejectionCount = (existing.rejectionCount || 0) + (rejectedGuidanceId ? 1 : 0);
    existing.updatedAt = now;
    saveState();
    el.guidanceAnswer.innerHTML = `<article class="guidance-saved"><i data-lucide="check-circle"></i><strong>Dúvida pendente atualizada para Mayssa.</strong></article>`;
    renderGuidance();
    renderUpdates();
    refreshIcons();
    return;
  }
  const newQuestion = normalizeGuidanceQuestion({
    id: id(),
    question,
    stage,
    clientName,
    askedBy: currentUser.id,
    status: "Pendente",
    rejectedGuidanceId,
    rejectionCount: rejectedGuidanceId ? 1 : 0,
    createdAt: now,
    updatedAt: now,
  });
  state.guidanceQuestions.unshift(newQuestion);
  recordActivity("guidance", `Registrou dúvida pendente: ${truncateHistoryValue(question, 80)}.`, newQuestion.stage || "", { visibility: "admin" });
  saveState();
  el.guidanceAnswer.innerHTML = `<article class="guidance-saved"><i data-lucide="check-circle"></i><strong>Dúvida registrada para Mayssa.</strong></article>`;
  renderGuidance();
  renderUpdates();
}

function registerGuidanceMismatch(guidanceId) {
  const question = el.guidanceAnswer.dataset.currentQuestion || el.guidanceQuestionInput.value.trim();
  if (!question) return;
  const guidance = state.guidanceItems.find((item) => item.id === guidanceId);
  if (guidance) {
    guidance.mismatchCount = (guidance.mismatchCount || 0) + 1;
    saveState();
  }
  savePendingGuidanceQuestion(question, {
    stage: guidance?.stage || "",
    rejectedGuidanceId: guidanceId,
  });
}

function guidancePendingQuestions() {
  const pending = (state.guidanceQuestions || []).filter((question) => question.status === "Pendente");
  return currentUser.role === "admin" ? pending : pending.filter((question) => question.askedBy === currentUser.id);
}

function openGuidanceDialog(guidanceId = null, questionId = null) {
  if (currentUser.role !== "admin") return;
  const guidance = state.guidanceItems.find((item) => item.id === guidanceId);
  const question = state.guidanceQuestions.find((item) => item.id === questionId);
  const draft = normalizeGuidanceItem(guidance || {
    title: question ? truncateHistoryValue(question.question, 70) : "",
    stage: question?.stage || "",
    situation: question?.question || "",
  });
  openSimpleDialog(guidance ? "Editar orientação" : "Nova orientação", [
    { label: "Título", name: "title", type: "text", value: draft.title },
    { label: "Etapa", name: "stage", type: "select", value: draft.stage, options: guidanceStages().map((stage) => ({ value: stage, label: stage })) },
    { label: "Status da orientação", name: "status", type: "select", value: draft.status, options: guidanceStatusValues().map((status) => ({ value: status, label: status })) },
    { label: "Situação", name: "situation", type: "textarea", rows: 3, value: draft.situation },
    { label: "Conduta", name: "conduct", type: "textarea", rows: 4, value: draft.conduct },
    { label: "Quando chamar Mayssa", name: "whenCallMayssa", type: "textarea", rows: 3, value: draft.whenCallMayssa },
    { label: "Não usar quando", name: "notUseWhen", type: "textarea", rows: 3, value: draft.notUseWhen },
    { label: "Exemplos de perguntas", name: "examples", type: "textarea", rows: 3, value: draft.examples },
    { label: "Palavras-chave e termos relacionados", name: "keywords", type: "textarea", rows: 2, value: draft.keywords },
    { label: "Importante", name: "important", type: "select", value: draft.important ? "Sim" : "Não", options: ["Não", "Sim"].map((value) => ({ value, label: value })) },
  ], (values) => {
    if (!values.title || !values.conduct) {
      alert("Informe pelo menos o título e a conduta.");
      return false;
    }
    const now = new Date().toISOString();
    const payload = normalizeGuidanceItem({
      ...draft,
      ...values,
      important: values.important === "Sim",
      updatedAt: now,
      updatedBy: currentUser.id,
      createdAt: draft.createdAt || now,
      createdBy: draft.createdBy || currentUser.id,
    });
    if (guidance) {
      Object.assign(guidance, payload, {
        versions: [guidanceVersionSnapshot(guidance, now), ...(guidance.versions || [])].slice(0, 20),
      });
      recordActivity("guidance", `Atualizou orientação: ${payload.title}.`, payload.stage);
    } else {
      state.guidanceItems.unshift({ ...payload, createdAt: now, updatedAt: now, createdBy: currentUser.id, updatedBy: currentUser.id, versions: [] });
      recordActivity("guidance", `Criou orientação: ${payload.title}.`, payload.stage);
    }
    if (question) {
      question.status = "Virou orientação";
      question.guidanceId = payload.id;
      question.updatedAt = now;
    }
    saveState();
    renderGuidance();
    renderUpdates();
  });
}

function guidanceVersionSnapshot(guidance, savedAt = new Date().toISOString()) {
  return normalizeGuidanceVersion({
    title: guidance.title,
    stage: guidance.stage,
    status: guidance.status,
    situation: guidance.situation,
    conduct: guidance.conduct,
    whenCallMayssa: guidance.whenCallMayssa,
    notUseWhen: guidance.notUseWhen,
    examples: guidance.examples,
    keywords: guidance.keywords,
    important: guidance.important,
    savedAt,
    savedBy: guidance.updatedBy || guidance.createdBy || currentUser?.id || "",
  });
}

function archiveGuidanceItem(guidanceId) {
  if (currentUser.role !== "admin") return;
  const guidance = state.guidanceItems.find((item) => item.id === guidanceId);
  if (!guidance || guidance.status === "Arquivada") return;
  if (!confirm(`Arquivar a orientação "${guidance.title}"? Ela sai das buscas, mas continua guardada.`)) return;
  const now = new Date().toISOString();
  guidance.versions = [guidanceVersionSnapshot(guidance, now), ...(guidance.versions || [])].slice(0, 20);
  guidance.status = "Arquivada";
  guidance.archivedAt = now;
  guidance.updatedAt = now;
  guidance.updatedBy = currentUser.id;
  recordActivity("guidance", `Arquivou orientação: ${guidance.title}.`, guidance.stage);
  saveState();
  renderGuidance();
  renderUpdates();
}

function restoreGuidanceItem(guidanceId) {
  if (currentUser.role !== "admin") return;
  const guidance = state.guidanceItems.find((item) => item.id === guidanceId);
  if (!guidance || guidance.status !== "Arquivada") return;
  const now = new Date().toISOString();
  guidance.versions = [guidanceVersionSnapshot(guidance, now), ...(guidance.versions || [])].slice(0, 20);
  guidance.status = "Publicada";
  guidance.archivedAt = "";
  guidance.updatedAt = now;
  guidance.updatedBy = currentUser.id;
  recordActivity("guidance", `Restaurou orientação: ${guidance.title}.`, guidance.stage);
  saveState();
  renderGuidance();
  renderUpdates();
}

function deleteGuidanceItem(guidanceId) {
  archiveGuidanceItem(guidanceId);
}

function openAttachGuidanceQuestionDialog(questionId) {
  if (currentUser.role !== "admin") return;
  const question = state.guidanceQuestions.find((item) => item.id === questionId);
  if (!question) return;
  const options = guidanceLibraryBaseItems("")
    .filter((item) => item.status !== "Arquivada")
    .sort((a, b) => a.title.localeCompare(b.title, "pt-BR"))
    .map((item) => ({ value: item.id, label: `${item.title || "Orientação sem título"} (${item.stage || "Sem etapa"})` }));
  if (!options.length) {
    alert("Cadastre uma orientação antes de vincular essa dúvida.");
    return;
  }

  openSimpleDialog("Adicionar dúvida a orientação", [
    { label: "Dúvida", name: "question", type: "readonly", value: question.question },
    { label: "Orientação existente", name: "guidanceId", type: "select", value: question.rejectedGuidanceId || options[0].value, options },
  ], (values) => {
    const guidance = state.guidanceItems.find((item) => item.id === values.guidanceId);
    if (!guidance) return false;
    const now = new Date().toISOString();
    guidance.versions = [guidanceVersionSnapshot(guidance, now), ...(guidance.versions || [])].slice(0, 20);
    guidance.examples = appendGuidanceExample(guidance.examples, question.question);
    guidance.updatedAt = now;
    guidance.updatedBy = currentUser.id;
    question.status = "Adicionada à orientação";
    question.guidanceId = guidance.id;
    question.updatedAt = now;
    recordActivity("guidance", `Adicionou dúvida à orientação: ${guidance.title}.`, guidance.stage);
    saveState();
    renderGuidance();
    renderUpdates();
  });
}

function appendGuidanceExample(existingExamples, newExample) {
  const list = String(existingExamples || "")
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
  if (!list.some((item) => normalize(item) === normalize(newExample))) list.push(newExample.trim());
  return list.join("\n");
}

function dismissGuidanceQuestion(questionId) {
  if (currentUser.role !== "admin") return;
  const question = state.guidanceQuestions.find((item) => item.id === questionId);
  if (!question) return;
  question.status = "Resolvida";
  question.updatedAt = new Date().toISOString();
  saveState();
  renderGuidance();
}

function activityTypeLabel(type) {
  return {
    client: "Cliente",
    note: "Anotação",
    status: "Status",
    task: "Tarefa",
    meeting: "Reunião",
    deadline: "Prazo",
    monthly: "Mensal",
    guidance: "Orientação",
    marketing: "Marketing",
    finance: "Financeiro",
    history: "Histórico",
    sync: "Sincronização",
  }[type] || "Atualização";
}

function activityIcon(type) {
  return {
    client: "contact",
    note: "message-square",
    status: "tag",
    task: "list-checks",
    meeting: "users-round",
    deadline: "calendar-clock",
    monthly: "calendar-check",
    guidance: "book-open-check",
    marketing: "megaphone",
    finance: "banknote",
    history: "file-clock",
    sync: "cloud-alert",
  }[type] || "bell";
}

function renderTaskPeriodControls(overdueCount) {
  const week = weekDays(activeTaskDate);
  const weekStart = week[0];
  const weekEnd = week[6];
  el.taskPeriodLabel.textContent = taskWeekRangeLabel(weekStart, weekEnd);

  const currentWeekKey = localDateKey(startOfWeek(new Date()));
  const activeWeekKey = localDateKey(weekStart);
  el.todayTaskButton.hidden = currentWeekKey === activeWeekKey;

  el.taskOverdueJump.textContent = overdueCount ? `${overdueCount} ${overdueCount === 1 ? "atrasada" : "atrasadas"} abaixo ↓` : "";
  el.taskOverdueJump.hidden = !overdueCount;
  el.taskWeekOutsideSummary.hidden = !overdueCount;
}

function renderTaskCalendar(items) {
  el.taskCenterList.innerHTML = renderTaskWeekBoard(items);
}

function isOpenTaskBefore(item, date) {
  return item.kind.includes("Tarefa") && item.urgency !== "done" && Boolean(item.date && item.date < date);
}

function tasksOverdueBeforeCurrentWeek(items, today = new Date()) {
  const cutoff = localDateKey(startOfWeek(today));
  return items.filter((item) => isOpenTaskBefore(item, cutoff))
    .sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "pt-BR"));
}

function overdueOwnerGroups(items) {
  const selectedOwner = taskMineOnly ? currentUser.id : el.taskOwnerFilter.value;
  const groups = new Map((selectedOwner ? [selectedOwner] : activeTeamUsers().map((user) => user.id))
    .map((id) => [id, []]));
  for (const item of items) {
    const ownerId = item.ownerId || "";
    if (selectedOwner && ownerId !== selectedOwner) continue;
    if (!groups.has(ownerId)) groups.set(ownerId, []);
    groups.get(ownerId).push(item);
  }
  return groups;
}

function renderOverdueTaskBlock(items) {
  if (!items.length) {
    el.taskOverdueWorkspace.innerHTML = "";
    return;
  }
  const busy = movingOverdueTasks ? "disabled" : "";
  el.taskOverdueWorkspace.innerHTML = `
    <section id="taskOverdueBlock" class="task-overdue-block" aria-labelledby="taskOverdueHeading">
      <header class="task-overdue-heading">
        <div>
          <h3 id="taskOverdueHeading" tabindex="-1">Atrasadas · <span>${items.length}</span></h3>
          <span>venceram antes desta semana</span>
        </div>
        <button class="task-overdue-action" type="button" data-overdue-today-all ${busy}>${movingOverdueTasks ? "Salvando..." : "Trazer todas para hoje"}</button>
      </header>
      <div class="task-overdue-grid">
        ${Array.from(overdueOwnerGroups(items), ([ownerId, tasks], index) => {
          const owner = ownerName(ownerId);
          const expanded = expandedOverdueOwners.has(ownerId);
          const listId = `taskOverdueList-${index}`;
          return `
            <section class="task-overdue-owner ${taskOwnerClass(ownerId)}">
              <header>
                ${taskOwnerAvatar(ownerId)}
                <h4>${escapeHtml(owner)}</h4>
                <span class="${tasks.length ? "overdue-count" : "on-track"}">${tasks.length ? `${tasks.length} ${tasks.length === 1 ? "atrasada" : "atrasadas"}` : "em dia"}</span>
              </header>
              ${tasks.length ? `
                <ul id="${listId}">
                  ${(expanded ? tasks : tasks.slice(0, 5)).map(renderOverdueTaskRow).join("")}
                </ul>
                ${tasks.length > 5 ? `<button class="task-overdue-action task-overdue-expand" type="button" data-overdue-owner="${escapeAttr(ownerId)}" aria-controls="${listId}" aria-expanded="${expanded}">${expanded ? "Mostrar menos" : `Ver todas (${tasks.length})`}</button>` : ""}
              ` : `<p class="task-overdue-empty">Nada atrasado.</p>`}
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderOverdueTaskRow(item) {
  const key = escapeAttr(taskItemKey(item));
  const title = privacyModeEnabled ? "Tarefa" : item.title;
  const client = privacyModeEnabled ? "" : taskItemContext(item);
  const days = -taskDayDistance(item.date);
  const busy = movingOverdueTasks ? "disabled" : "";
  return `
    <li class="task-overdue-row">
      <button class="task-week-complete" type="button" data-overdue-complete="${key}" aria-label="Concluir ${escapeAttr(title)}" ${busy}></button>
      <button class="task-overdue-open" type="button" data-overdue-open="${key}">
        <strong title="${escapeAttr(title)}">${escapeHtml(title)}</strong>
        ${client ? `<span title="${escapeAttr(client)}">${escapeHtml(client)}</span>` : ""}
      </button>
      <span class="task-overdue-age">há ${days} ${days === 1 ? "dia" : "dias"}</span>
      <button class="task-overdue-action task-overdue-today" type="button" data-overdue-today="${key}" aria-label="Trazer para hoje: ${escapeAttr(title)}" ${busy}>Hoje <i data-lucide="arrow-right"></i></button>
    </li>
  `;
}

function scrollToOverdueTasks() {
  const heading = el.taskOverdueWorkspace.querySelector("#taskOverdueHeading");
  heading?.focus({ preventScroll: true });
  const target = heading || el.taskCenterList.querySelector(".task-week-card.overdue[data-task-drag-key]") || el.taskCenterList;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  target.scrollIntoView({ behavior, block: "start" });
}

function handleOverdueTaskAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-overdue-owner")) {
    const ownerId = button.dataset.overdueOwner;
    if (expandedOverdueOwners.has(ownerId)) expandedOverdueOwners.delete(ownerId);
    else expandedOverdueOwners.add(ownerId);
    renderOverdueTaskBlock(tasksOverdueBeforeCurrentWeek(filterTaskCenterItems(taskCenterItems())));
    refreshIcons();
    [...el.taskOverdueWorkspace.querySelectorAll("[data-overdue-owner]")]
      .find((candidate) => candidate.dataset.overdueOwner === ownerId)?.focus({ preventScroll: true });
  } else if (button.dataset.overdueOpen) {
    openTaskCenterItem(button.dataset.overdueOpen);
  } else if (!movingOverdueTasks) {
    if (button.dataset.overdueComplete) toggleTaskCenterItemCompletion(button.dataset.overdueComplete);
    if (button.dataset.overdueToday) moveOverdueTasksToToday(button.dataset.overdueToday);
    if (button.hasAttribute("data-overdue-today-all")) moveOverdueTasksToToday();
  }
}

async function moveOverdueTasksToToday(key = null) {
  if (movingOverdueTasks) return;
  const items = tasksOverdueBeforeCurrentWeek(filterTaskCenterItems(taskCenterItems()))
    .filter((item) => key === null || taskItemKey(item) === key);
  if (!items.length) return;

  movingOverdueTasks = true;
  el.taskOverdueWorkspace.setAttribute("aria-busy", "true");
  el.taskOverdueWorkspace.querySelectorAll("[data-overdue-today-all], [data-overdue-today], [data-overdue-complete]")
    .forEach((button) => {
      button.disabled = true;
      if (button.hasAttribute("data-overdue-today-all")) button.textContent = "Salvando...";
    });
  el.taskOverdueStatus.textContent = "";
  const today = localDateKey();
  let moved = 0;
  try {
    await flushCloudState();
    // Each task can write a record and an activity; keep each batch below the save limit.
    for (let offset = 0; offset < items.length; offset += 20) {
      let batchSize = 0;
      for (const item of items.slice(offset, offset + 20)) {
        const context = taskRecordContext(item);
        if (context?.kind !== "task" || context.record.dueDate !== item.date || isCompletedTaskStatus(context.record.status)) continue;
        changeTaskDueDate(item, context, today, { deferSave: true });
        batchSize += 1;
      }
      if (batchSize) {
        saveState();
        await flushCloudState();
        moved += batchSize;
      }
    }
  } catch (error) {
    console.error(error);
    showSyncError(error);
  } finally {
    movingOverdueTasks = false;
    el.taskOverdueWorkspace.removeAttribute("aria-busy");
    if (moved) activeTaskDate = new Date();
    renderTaskCenter();
    renderUpdates();
    if (moved) el.taskOverdueStatus.textContent = moved === 1 ? "1 tarefa trazida para hoje." : `${moved} tarefas trazidas para hoje.`;
  }
}

function taskWeekRangeLabel(start, end) {
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  if (sameMonth) {
    const month = start.toLocaleDateString("pt-BR", { month: "long" });
    return `${start.getDate()} a ${end.getDate()} de ${month}`;
  }
  const shortMonth = (date) => date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  if (start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()} ${shortMonth(start)} a ${end.getDate()} ${shortMonth(end)}`;
  }
  return `${start.getDate()} ${shortMonth(start)} ${start.getFullYear()} a ${end.getDate()} ${shortMonth(end)} ${end.getFullYear()}`;
}

function renderTaskDayBoard(items) {
  const selectedDay = localDateKey(activeTaskDate);
  const openItems = items.filter((item) => item.urgency !== "done");
  const adminItems = currentUser.role === "admin"
    ? openItems.filter((item) => item.visibility === "admin")
    : [];
  const operationalItems = openItems.filter((item) => item.visibility !== "admin");
  const waitingItems = operationalItems.filter((item) => isWaitingReturnItem(item, selectedDay));
  const activeOperationalItems = operationalItems.filter((item) => !isWaitingReturnItem(item, selectedDay));
  const todayItems = activeOperationalItems.filter((item) => item.date === selectedDay);
  const overdueItems = activeOperationalItems.filter((item) => item.urgency === "overdue");
  const upcomingItems = operationalItems
    .filter((item) => item.date && item.date > selectedDay && !isWaitingReturnItem(item, selectedDay));
  const dayTitle = selectedDay === localDateKey() ? "Prioridades de hoje" : "Prioridades do dia";

  return `
    <div class="task-dashboard-board">
      <div class="task-dashboard-main">
        ${renderTaskTablePanel("Atrasadas", overdueItems, "overdue", "triangle-alert", {
          limit: 80,
          subtitle: "resolva primeiro",
          strongBadge: true,
          empty: "Nada atrasado. Bom trabalho.",
        })}
        ${renderTaskTablePanel(dayTitle, todayItems, "today", "circle-dot", {
          limit: 80,
          subtitle: selectedDay === localDateKey() ? "vencem hoje" : "vencem neste dia",
          empty: "Sem prioridades para hoje.",
        })}
        ${renderTaskTablePanel("Próximas ações", upcomingItems, "upcoming", "list-checks", {
          limit: 80,
          subtitle: "próximos dias",
          empty: "Nenhuma ação agendada.",
          collapsible: true,
        })}
        ${currentUser.role === "admin" ? `
          <div class="task-admin-board">
            ${renderTaskTablePanel("Tarefas da administração", adminItems, "admin-only", "shield-check", {
              limit: 80,
              subtitle: "exclusivas do administrativo",
              empty: "Nenhuma tarefa exclusiva da administração.",
            })}
          </div>
        ` : ""}
      </div>
      <aside class="task-dashboard-side">
        ${renderTaskWaitingPanel(waitingItems)}
      </aside>
    </div>
  `;
}

function renderTaskListBoard(items) {
  const openItems = items.filter((item) => item.urgency !== "done");
  const doneItems = items.filter((item) => item.urgency === "done").slice(0, 8);
  return `
    <div class="task-list-board">
      ${renderTaskTablePanel("Tarefas em lista", openItems, "list", "list", { limit: 80, empty: "Nenhuma tarefa encontrada." })}
      ${doneItems.length ? renderTaskTablePanel("Concluídas recentes", doneItems, "done", "check-circle-2", { limit: 8 }) : ""}
    </div>
  `;
}

function renderTaskTablePanel(title, items, key, icon, options = {}) {
  const limit = options.limit || 6;
  const visibleItems = [...items].sort(taskItemSorter).slice(0, limit);
  const hiddenCount = Math.max(0, items.length - visibleItems.length);
  const collapsed = Boolean(options.collapsible && collapsedTaskPanels.has(key));
  return `
    <section class="task-work-panel ${key} ${items.length ? "has-items" : "is-empty"} ${collapsed ? "is-collapsed" : ""}">
      <header class="task-panel-heading">
        <span class="task-panel-title">${escapeHtml(title)}</span>
        <strong class="task-panel-count ${options.strongBadge && items.length ? "strong" : ""}">${items.length}</strong>
        ${options.subtitle ? `<small>${escapeHtml(options.subtitle)}</small>` : ""}
        ${options.collapsible ? `
          <button class="task-panel-toggle" type="button" data-toggle-task-panel="${escapeAttr(key)}" aria-expanded="${!collapsed}" aria-label="${collapsed ? "Expandir" : "Ocultar"} ${escapeAttr(title)}" title="${collapsed ? "Expandir" : "Ocultar"} ${escapeAttr(title)}">
            <i data-lucide="chevron-${collapsed ? "down" : "up"}"></i>
          </button>
        ` : ""}
      </header>
      <div class="task-table-list" ${collapsed ? "hidden" : ""}>
        ${visibleItems.length ? visibleItems.map(renderTaskTableRow).join("") : `<p class="empty-state compact">${escapeHtml(options.empty || "Sem tarefas.")}</p>`}
      </div>
      ${hiddenCount && !collapsed ? `<button class="task-panel-link" type="button" data-task-status-jump="${escapeAttr(key)}">Ver todas (${items.length})</button>` : ""}
    </section>
  `;
}

function renderTaskWaitingPanel(items) {
  const ordered = [...items].sort(taskItemSorter);
  const groups = [
    {
      label: "Cliente",
      items: ordered.filter((item) => localizeLabel(item.status || "") !== "Aguardando terceiro"),
    },
    {
      label: "Terceiros",
      items: ordered.filter((item) => localizeLabel(item.status || "") === "Aguardando terceiro"),
    },
  ].filter((group) => group.items.length);

  return `
    <section class="task-side-panel task-return-panel waiting">
      <header class="task-return-heading">
        <div>
          <span>Aguardando retorno</span>
          <strong>${items.length}</strong>
        </div>
        <small>Cobre quem está devendo resposta.</small>
      </header>
      ${groups.length
        ? groups.map((group) => `
            <section class="task-return-group">
              <h4>${escapeHtml(group.label)} · ${group.items.length}</h4>
              <div class="task-side-list">${group.items.map(renderTaskSideRow).join("")}</div>
            </section>
          `).join("")
        : `<p class="empty-state compact">Nenhum retorno pendente.</p>`}
    </section>
  `;
}

function renderTaskTableRow(item) {
  const key = taskItemKey(item);
  const expanded = expandedTaskCardIds.has(key);
  const statusLabel = localizeLabel(item.status || (item.kind.includes("Tarefa") ? "Pendente" : item.kind));
  const priority = normalizeTaskPriority(item.priority);
  return `
    <article class="task-table-row ${taskTypeClass(item)} ${taskOwnerClass(item.ownerId)} ${item.urgency} priority-${normalize(priority)} status-${taskStatusClass(statusLabel)} ${expanded ? "expanded" : ""}" data-toggle-task-card="${escapeAttr(key)}">
      <span class="task-check-ring" aria-hidden="true"></span>
      <div class="task-row-content">
        <div class="task-row-title">
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(taskItemContext(item))}</small>
        </div>
        <div class="task-row-meta">
          <span class="task-row-owner">
            ${taskOwnerAvatar(item.ownerId)}
            <span>${escapeHtml(ownerName(item.ownerId))}</span>
          </span>
          <span class="task-row-date ${item.urgency}"><i data-lucide="calendar"></i>${escapeHtml(taskDateMetaText(item))}</span>
          ${taskRecurrenceBadge(item.recorrencia)}
          <span class="task-row-status"><span class="task-status-pill">${escapeHtml(statusLabel)}</span></span>
          ${priority === "Normal" ? "" : `<span class="task-row-priority"><span class="priority-pill">${escapeHtml(priority)}</span></span>`}
        </div>
      </div>
      <div class="task-row-control">${taskCompactAction(item)}</div>
      <div class="task-row-expanded" ${expanded ? "" : "hidden"}>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${item.followUpNotes ? `<p><strong>Acompanhamento:</strong> ${escapeHtml(item.followUpNotes)}</p>` : ""}
        <div class="task-row-expanded-actions">
          ${taskStatusControl(item, statusLabel)}
          ${taskSecondaryActions(item)}
        </div>
      </div>
    </article>
  `;
}

function renderTaskSideRow(item) {
  const key = taskItemKey(item);
  const expanded = expandedTaskCardIds.has(key);
  const statusLabel = localizeLabel(item.status || (item.kind.includes("Tarefa") ? "Pendente" : item.kind));
  return `
    <article class="task-side-row ${taskTypeClass(item)} ${taskOwnerClass(item.ownerId)} ${item.urgency} ${expanded ? "expanded" : ""}" data-toggle-task-card="${escapeAttr(key)}">
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(taskItemContext(item))}</small>
      </div>
      <div class="task-side-meta">
        <span class="task-side-owner">${taskOwnerAvatar(item.ownerId)}<span>${escapeHtml(ownerName(item.ownerId))}</span></span>
        <span class="task-waiting-age">${escapeHtml(taskWaitingElapsedText(item))}</span>
        ${taskRecurrenceBadge(item.recorrencia)}
      </div>
      <div class="task-side-actions">
        ${taskStatusControl(item, statusLabel)}
        ${taskSidePrimaryAction(item)}
      </div>
      <div class="task-side-details" ${expanded ? "" : "hidden"}>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        ${item.followUpNotes ? `<p><strong>Acompanhamento:</strong> ${escapeHtml(item.followUpNotes)}</p>` : ""}
        ${taskSecondaryActions(item)}
      </div>
    </article>
  `;
}

function taskItemContext(item) {
  if (item.internalMeetingId) return item.clientName && item.clientName !== "Reunião" ? item.clientName : "Agenda";
  if (item.marketingItemId) return item.clientName || "Conteúdo de marketing";
  if (item.internalTaskId) return item.visibility === "admin" ? "Somente admin" : "Equipe interna";
  return item.clientName || "Cliente não informado";
}

function taskOwnerAvatar(userId) {
  return `<span class="task-owner-avatar">${escapeHtml(userInitials(ownerName(userId)))}</span>`;
}

function taskDateText(item) {
  if (!item.date) return "Sem prazo";
  const today = localDateKey();
  const tomorrow = localDateKey(new Date(Date.now() + 86400000));
  const base = item.date === today ? "Hoje" : item.date === tomorrow ? "Amanhã" : formatDate(item.date);
  const timeMatch = String(item.description || "").match(/Horário:\s*([0-9]{2}:[0-9]{2})/);
  return timeMatch ? `${base}, ${timeMatch[1]}` : base;
}

function taskRecurrenceBadge(value) {
  const recurrence = TASK_RECURRENCE.normalize(value);
  if (!recurrence) return "";
  const tooltip = `${TASK_RECURRENCE.fullLabel(recurrence)} · ao concluir, a próxima é criada automaticamente`;
  return `<span class="task-recurrence-badge" title="${escapeAttr(tooltip)}"><i data-lucide="repeat-2"></i>${escapeHtml(TASK_RECURRENCE.shortLabel(recurrence))}</span>`;
}

function taskDateMetaText(item) {
  if (!item.date) return "Sem prazo";
  const dayDistance = taskDayDistance(item.date);
  if (item.urgency === "overdue" && dayDistance < 0) {
    const lateDays = Math.abs(dayDistance);
    return `${formatShortDate(item.date)} · ${lateDays} ${lateDays === 1 ? "dia" : "dias"} de atraso`;
  }
  return taskDateText(item);
}

function taskWaitingElapsedText(item) {
  if (!item.date) return "sem data de retorno";
  const dayDistance = taskDayDistance(item.date);
  if (dayDistance === 0) return "parado hoje";
  if (dayDistance > 0) return `retorno em ${dayDistance} ${dayDistance === 1 ? "dia" : "dias"}`;
  const stoppedDays = Math.abs(dayDistance);
  return `parado há ${stoppedDays} ${stoppedDays === 1 ? "dia" : "dias"}`;
}

function taskDayDistance(dateValue) {
  const target = new Date(`${dateValue}T12:00:00`);
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

function taskCompactAction(item) {
  if (item.internalTaskId) return `<button class="icon-button task-compact-action" type="button" data-edit-internal-task="${escapeAttr(item.internalTaskId)}" aria-label="Editar tarefa"><i data-lucide="chevron-right"></i></button>`;
  if (item.internalMeetingId) return `<button class="icon-button task-compact-action" type="button" data-edit-meeting="${escapeAttr(item.internalMeetingId)}" aria-label="Editar reunião"><i data-lucide="chevron-right"></i></button>`;
  if (item.clientId) return `<button class="icon-button task-compact-action" type="button" data-open-task-client="${escapeAttr(item.clientId)}" data-client-source="${escapeAttr(item.clientSource || "inss")}" aria-label="Abrir card do cliente"><i data-lucide="chevron-right"></i></button>`;
  return "";
}

function taskSidePrimaryAction(item) {
  if (item.internalTaskId) return `<button class="small-button" type="button" data-edit-internal-task="${escapeAttr(item.internalTaskId)}">Abrir <i data-lucide="chevron-right"></i></button>`;
  if (item.internalMeetingId) return `<button class="small-button" type="button" data-edit-meeting="${escapeAttr(item.internalMeetingId)}">Abrir <i data-lucide="chevron-right"></i></button>`;
  if (item.clientId) return `<button class="small-button" type="button" data-open-task-client="${escapeAttr(item.clientId)}" data-client-source="${escapeAttr(item.clientSource || "inss")}">Abrir <i data-lucide="chevron-right"></i></button>`;
  return "";
}

function taskPrimaryAction(item) {
  if (item.internalTaskId) return `<button class="icon-button" type="button" data-edit-internal-task="${escapeAttr(item.internalTaskId)}" aria-label="Editar tarefa"><i data-lucide="pencil"></i></button>`;
  if (item.internalMeetingId) return `<button class="icon-button" type="button" data-edit-meeting="${escapeAttr(item.internalMeetingId)}" aria-label="Editar reunião"><i data-lucide="pencil"></i></button>`;
  if (item.clientId) return `<button class="small-button" type="button" data-open-task-client="${escapeAttr(item.clientId)}" data-client-source="${escapeAttr(item.clientSource || "inss")}"><i data-lucide="external-link"></i> Abrir</button>`;
  return "";
}

function taskSecondaryActions(item) {
  if (item.internalTaskId) {
    return `<div class="inline-actions">
      ${item.marketingItemId ? `<button class="small-button" type="button" data-open-task-marketing="${escapeAttr(item.marketingItemId)}"><i data-lucide="megaphone"></i> Abrir conteúdo</button>` : ""}
      <button class="icon-button danger-icon" type="button" data-remove-internal-task="${escapeAttr(item.internalTaskId)}" aria-label="Remover tarefa"><i data-lucide="trash-2"></i></button>
    </div>`;
  }
  if (item.internalMeetingId) {
    return `<button class="icon-button danger-icon" type="button" data-remove-meeting="${escapeAttr(item.internalMeetingId)}" aria-label="Remover reunião"><i data-lucide="trash-2"></i></button>`;
  }
  if (item.clientId) return `<button class="small-button" type="button" data-open-task-client="${escapeAttr(item.clientId)}" data-client-source="${escapeAttr(item.clientSource || "inss")}"><i data-lucide="external-link"></i> Abrir card</button>`;
  return "";
}

function taskStatusControl(item, statusLabel) {
  if (!item.kind.includes("Tarefa")) return `<span class="task-type-pill">${escapeHtml(statusLabel)}</span>`;
  return `<select class="task-status-select" data-center-task-status="${escapeAttr(item.id)}" data-task-source="${item.internalTaskId ? "internal" : "client"}" data-client-id="${escapeAttr(item.clientId || "")}" data-client-source="${escapeAttr(item.clientSource || "inss")}" data-task-id="${escapeAttr(item.id)}">${taskStatusOptions(statusLabel)}</select>`;
}

function isWaitingReturnItem(item, referenceDay = localDateKey()) {
  const status = localizeLabel(item.status || "");
  const waiting = ["Aguardando cliente", "Aguardando terceiro"].includes(status) || item.urgency === "waiting";
  return waiting && item.urgency !== "done";
}

function renderOverdueTasks(items) {
  if (!items.length) return "";
  return `
    <section class="overdue-panel">
      <header>
        <span><i data-lucide="alert-triangle"></i>Atrasadas</span>
        <strong>${items.length}</strong>
      </header>
      <div class="overdue-grid">
        ${renderTaskGroupItems(items, "overdue-fixed", { showDate: true })}
      </div>
    </section>
  `;
}

function renderTaskWeekBoard(items) {
  const today = localDateKey();
  const days = weekDays(activeTaskDate);
  const weekend = days.slice(5);
  const weekendKeys = weekend.map((day) => localDateKey(day));
  const weekendItems = items.filter((item) => weekendKeys.includes(item.date));
  const weekendOpen = weekendItems.filter((item) => item.urgency !== "done").length;
  return `
    <div class="task-week-scroll">
      <div class="task-week-board">
      ${days.slice(0, 5)
        .map((day) => {
          const key = localDateKey(day);
          const dayItems = items.filter((item) => item.date === key).sort(taskWeekCardSorter);
          const openCount = dayItems.filter((item) => item.urgency !== "done").length;
          return `
            <section class="task-day-column ${key === today ? "today" : ""}" data-task-drop-date="${key}">
              <header>
                <span>${weekdayLabel(day).slice(0, 3).toUpperCase()}</span>
                <strong>${day.getDate()}</strong>
                <small>${dayItems.length ? `${openCount}/${dayItems.length}` : ""}</small>
              </header>
              <div class="task-day-items">
                ${dayItems.length ? dayItems.map(renderTaskWeekCard).join("") : `<p class="task-week-empty">Nada agendado</p>`}
              </div>
              <button class="task-day-add" type="button" data-add-task-for-date="${key}"><i data-lucide="plus"></i> Tarefa</button>
            </section>
          `;
        })
        .join("")}
        <section class="task-day-column task-weekend-column ${weekendKeys.includes(today) ? "today" : ""}">
          <header>
            <span>SÁB · DOM</span>
            <strong>${weekend[0].getDate()}–${weekend[1].getDate()}</strong>
            <small>${weekendItems.length ? `${weekendOpen}/${weekendItems.length}` : ""}</small>
          </header>
          <div class="task-weekend-days">
            ${weekend.map((day, index) => {
              const key = weekendKeys[index];
              const label = `${index === 0 ? "Sáb" : "Dom"} ${day.getDate()}`;
              const dayItems = weekendItems.filter((item) => item.date === key).sort(taskWeekCardSorter);
              return `<div class="task-weekend-day" data-task-drop-date="${key}" aria-label="${label}">
                ${dayItems.length
                  ? dayItems.map((item) => renderTaskWeekCard({ ...item, weekendLabel: label })).join("")
                  : `<p class="task-weekend-empty">${label} · Nada agendado</p>`}
              </div>`;
            }).join("")}
          </div>
          <div class="task-weekend-actions">
            ${weekendKeys.map((key, index) => `<button class="task-day-add" type="button" data-add-task-for-date="${key}" aria-label="Adicionar tarefa para ${index === 0 ? "sábado" : "domingo"}"><i data-lucide="plus"></i> ${index === 0 ? "Sáb" : "Dom"}</button>`).join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

function taskWeekCardSorter(a, b) {
  const completionDiff = Number(a.urgency === "done") - Number(b.urgency === "done");
  if (completionDiff) return completionDiff;
  const priorityDiff = taskPriorityRank(a.priority) - taskPriorityRank(b.priority);
  if (priorityDiff) return priorityDiff;
  return (a.title || "").localeCompare(b.title || "", "pt-BR");
}

function renderTaskWeekCard(item) {
  const key = taskItemKey(item);
  const completed = item.urgency === "done";
  const overdue = !completed && item.date && item.date < localDateKey();
  const priority = normalizeTaskPriority(item.priority);
  const canReschedule = item.kind.includes("Tarefa");
  const canComplete = canReschedule || item.kind === "Prazo";
  const openLabel = item.internalMeetingId ? "Editar reunião" : item.kind === "Prazo" ? "Abrir card do cliente" : "Abrir tarefa";
  return `
    <article class="task-week-card ${completed ? "done" : ""} ${overdue ? "overdue" : ""} ${taskOwnerClass(item.ownerId)} priority-${normalize(priority)}"
      ${canReschedule ? `draggable="true" data-task-drag-key="${escapeAttr(key)}"` : ""}>
      ${item.weekendLabel ? `<span class="task-weekend-badge">${escapeHtml(item.weekendLabel)}</span>` : ""}
      <div class="task-week-card-title-row">
        ${canComplete
          ? `<button class="task-week-complete" type="button" data-toggle-week-task-completion="${escapeAttr(key)}" aria-label="${completed ? "Reabrir" : "Concluir"} ${escapeAttr(item.title)}">${completed ? `<i data-lucide="check"></i>` : ""}</button>`
          : `<span class="task-week-type-icon" aria-hidden="true"><i data-lucide="users-round"></i></span>`}
        <button class="task-week-open" type="button" data-open-week-task="${escapeAttr(key)}" aria-label="${openLabel}">
          <strong>${escapeHtml(item.title)}</strong>
        </button>
      </div>
      <button class="task-week-context" type="button" data-open-week-task="${escapeAttr(key)}" aria-label="${openLabel}">${escapeHtml(taskItemContext(item))}</button>
      <div class="task-week-card-meta">
        ${taskOwnerAvatar(item.ownerId)}
        ${taskRecurrenceIcon(item.recorrencia)}
        ${priority === "Normal" ? "" : `<span class="priority-pill">${escapeHtml(priority)}</span>`}
        ${canReschedule ? `<span class="task-week-grip" aria-hidden="true" title="Arrastar para mudar o prazo"><i data-lucide="grip-vertical"></i></span>` : ""}
      </div>
    </article>
  `;
}

function taskRecurrenceIcon(value) {
  const recurrence = TASK_RECURRENCE.normalize(value);
  if (!recurrence) return "";
  const tooltip = `${TASK_RECURRENCE.fullLabel(recurrence)} · ao concluir, a próxima é criada automaticamente`;
  return `<span class="task-week-recurrence" title="${escapeAttr(tooltip)}" aria-label="${escapeAttr(tooltip)}"><i data-lucide="refresh-cw"></i></span>`;
}

function renderTaskMonthBoard(items) {
  const today = localDateKey();
  const days = monthCalendarDays(activeTaskDate);
  return `
    <div class="month-weekdays">
      ${["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => `<span>${day}</span>`).join("")}
    </div>
    <div class="task-month-board">
      ${days
        .map((day) => {
          const key = localDateKey(day);
          const inMonth = day.getMonth() === activeTaskDate.getMonth();
          const dayItems = items.filter((item) => item.date === key);
          const openDayItems = dayItems.filter((item) => item.urgency !== "done").sort(taskItemSorter);
          const doneCount = dayItems.length - openDayItems.length;
          return `
            <section class="task-month-day ${inMonth ? "" : "outside"} ${key === today ? "today" : ""}">
              <header>
                <strong>${day.getDate()}</strong>
                <span>${openDayItems.length}</span>
              </header>
              <div class="task-month-items">
                ${openDayItems.slice(0, 4).map((item) => renderTaskCalendarCard(item, true)).join("") || ""}
                ${openDayItems.length > 4 ? `<small>+${openDayItems.length - 4} tarefa(s)</small>` : ""}
                ${doneCount ? `<small>${doneCount} concluída${doneCount > 1 ? "s" : ""}</small>` : ""}
              </div>
            </section>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderNoDateTasks(items) {
  if (!items.length) return "";

  return `
    <section class="no-date-panel">
      <header>
        <strong>Sem prazo</strong>
        <span>${items.length}</span>
      </header>
      <div class="no-date-grid">
        ${renderTaskGroupItems(items, "no-date", { showDate: true })}
      </div>
    </section>
  `;
}

function renderTaskGroupItems(items, groupKey, options = {}) {
  if (!items.length) return "";
  const ordered = [...items].sort(taskItemSorter);
  const openItems = ordered.filter((item) => item.urgency !== "done");
  const doneItems = ordered.filter((item) => item.urgency === "done");
  return `
    ${openItems.map((item) => renderTaskCalendarCard(item, false, options)).join("")}
    ${renderCompletedTaskGroup(groupKey, doneItems, options)}
  `;
}

function renderCompletedTaskGroup(groupKey, items, options = {}) {
  if (!items.length) return "";
  const key = `done-${groupKey}`;
  const expanded = expandedCompletedTaskGroups.has(key);
  return `
    <div class="completed-task-group ${expanded ? "expanded" : ""}">
      <button class="completed-toggle" type="button" data-toggle-completed-group="${escapeAttr(key)}" aria-expanded="${expanded}">
        <i data-lucide="${expanded ? "chevron-up" : "chevron-down"}"></i>
        ${items.length} concluída${items.length > 1 ? "s" : ""}
      </button>
      <div class="completed-items" ${expanded ? "" : "hidden"}>
        ${items.map((item) => renderTaskCalendarCard(item, false, options)).join("")}
      </div>
    </div>
  `;
}

function bindTaskCenterActions() {
  bindTaskWeekDragAndDrop();

  document.querySelectorAll("[data-add-task-for-date]").forEach((button) => {
    button.addEventListener("click", () => openInternalTaskDialog(null, { dueDate: button.dataset.addTaskForDate || "" }));
  });

  document.querySelectorAll("[data-open-week-task]").forEach((button) => {
    button.addEventListener("click", () => openTaskCenterItem(button.dataset.openWeekTask));
  });

  document.querySelectorAll("[data-toggle-week-task-completion]").forEach((button) => {
    button.addEventListener("click", () => toggleTaskCenterItemCompletion(button.dataset.toggleWeekTaskCompletion));
  });

  document.querySelectorAll("[data-toggle-task-panel]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.toggleTaskPanel;
      if (collapsedTaskPanels.has(key)) collapsedTaskPanels.delete(key);
      else collapsedTaskPanels.add(key);
      renderTaskCenter();
    });
  });

  document.querySelectorAll("[data-toggle-task-card]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, select, input, textarea, a")) return;
      const key = card.dataset.toggleTaskCard;
      if (expandedTaskCardIds.has(key)) expandedTaskCardIds.delete(key);
      else expandedTaskCardIds.add(key);
      renderTaskCenter();
    });
  });

  document.querySelectorAll("[data-toggle-completed-group]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.toggleCompletedGroup;
      if (expandedCompletedTaskGroups.has(key)) expandedCompletedTaskGroups.delete(key);
      else expandedCompletedTaskGroups.add(key);
      renderTaskCenter();
    });
  });

  document.querySelectorAll("[data-task-status-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.taskStatusJump;
      if (key === "overdue" || key === "waiting") el.taskStatusFilter.value = key;
      else el.taskStatusFilter.value = "";
      renderTaskCenter();
    });
  });

  document.querySelectorAll("[data-open-task-client]").forEach((button) => {
    button.addEventListener("click", () => openLinkedClientRecord(button.dataset.openTaskClient, button.dataset.clientSource || "inss"));
  });

  document.querySelectorAll("[data-open-task-marketing]").forEach((button) => {
    button.addEventListener("click", () => {
      switchSection("marketingSection");
      openMarketingDialog(button.dataset.openTaskMarketing);
    });
  });

  document.querySelectorAll("[data-center-task-status]").forEach((select) => {
    select.addEventListener("change", () => {
      if (select.dataset.taskSource === "internal") {
        const task = state.internalTasks.find((item) => item.id === select.dataset.taskId);
        if (!task) return;
        const oldStatus = localizeLabel(task.status || "Pendente");
        if (oldStatus === select.value) return;
        task.status = select.value;
        task.updatedAt = new Date().toISOString();
        task.completedAt = isCompletedTaskStatus(select.value) ? new Date().toISOString() : null;
        if (!isCompletedTaskStatus(oldStatus) && isCompletedTaskStatus(select.value)) {
          createNextRecurringTask(task);
        }
        recordActivity("task", `Alterou tarefa interna: ${task.title || "Tarefa sem título"}.`, `Status: ${select.value}.`, taskActivityOptions(task, {
          internalTaskId: task.id,
          visibility: task.visibility,
        }));
        saveState();
        renderMetrics();
        renderTaskCenter();
        renderUpdates();
        return;
      }

      const linked = findLinkedClientRecord(select.dataset.clientId, select.dataset.clientSource || "inss");
      const client = linked?.record;
      const task = client?.tasks?.find((item) => item.id === select.dataset.taskId);
      if (!task) return;
      const oldStatus = localizeLabel(task.status || "Pendente");
      if (oldStatus === select.value) return;
      task.status = select.value;
      task.updatedAt = new Date().toISOString();
      task.completedAt = isCompletedTaskStatus(select.value) ? new Date().toISOString() : null;
      client.updatedAt = new Date().toISOString();
      if (!isCompletedTaskStatus(oldStatus) && isCompletedTaskStatus(select.value)) {
        createNextRecurringTask(task, { client, clientSource: linked.source });
      }
      addHistoryEntry(client, "Status de tarefa alterado", [
        `${task.title || "Tarefa sem título"}: ${oldStatus} -> ${select.value}.`,
      ]);
      recordActivity("task", `Alterou tarefa em ${client.clientName || "cliente"}.`, `${task.title || "Tarefa sem título"}: ${oldStatus} -> ${select.value}.`, taskActivityOptions(task, {
        clientId: client.id,
        clientSource: linked.source,
        clientName: client.clientName,
      }));
      saveState();
      renderMetrics();
      renderTaskCenter();
      renderUpdates();
    });
  });

  document.querySelectorAll("[data-edit-internal-task]").forEach((button) => {
    button.addEventListener("click", () => openInternalTaskDialog(button.dataset.editInternalTask));
  });

  document.querySelectorAll("[data-remove-internal-task]").forEach((button) => {
    button.addEventListener("click", () => {
      const task = state.internalTasks.find((item) => item.id === button.dataset.removeInternalTask);
      state.internalTasks = state.internalTasks.filter((item) => item.id !== button.dataset.removeInternalTask);
      if (task) {
        recordActivity("task", `Removeu tarefa interna: ${task.title || "Tarefa sem título"}.`, "", taskActivityOptions(task, {
          internalTaskId: task.id,
          visibility: task.visibility,
        }));
      }
      saveState();
      renderMetrics();
      renderTaskCenter();
      renderUpdates();
    });
  });

  document.querySelectorAll("[data-edit-meeting]").forEach((button) => {
    button.addEventListener("click", () => openMeetingDialog(button.dataset.editMeeting));
  });

  document.querySelectorAll("[data-remove-meeting]").forEach((button) => {
    button.addEventListener("click", () => {
      const meeting = state.meetings.find((item) => item.id === button.dataset.removeMeeting);
      state.meetings = state.meetings.filter((item) => item.id !== button.dataset.removeMeeting);
      if (meeting) recordActivity("meeting", `Removeu reunião: ${meeting.title || "Reunião sem título"}.`, "", { ownerId: meeting.ownerId });
      saveState();
      renderTaskCenter();
      renderUpdates();
    });
  });
}

function renderTaskOwnerFilter() {
  const selected = el.taskOwnerFilter.value;
  el.taskOwnerFilter.innerHTML = `<option value="">Todos os responsáveis</option>${state.users
    .map((user) => `<option value="${user.id}">${escapeHtml(user.name)}</option>`)
    .join("")}`;
  el.taskOwnerFilter.value = selected;
}

function renderTaskClientFilter() {
  if (!el.taskClientFilter) return;
  const selected = el.taskClientFilter.value;
  el.taskClientFilter.innerHTML = `<option value="">Todos os clientes</option><option value="internal">Equipe interna</option>${linkedClientRecords()
    .map((record) => `<option value="${escapeAttr(record.value)}">${escapeHtml(record.label)}</option>`)
    .join("")}`;
  el.taskClientFilter.value = selected;
}

function linkedClientRecords() {
  const inss = (state.clients || []).map((client) => ({
    id: client.id,
    source: "inss",
    value: linkedClientValue("inss", client.id),
    label: `${client.clientName || "Cliente sem nome"} | INSS de obras`,
    clientName: client.clientName || "Cliente sem nome",
    record: client,
  }));
  const regularizations = (state.regularizationClients || []).map((process) => ({
    id: process.id,
    source: "regularization",
    value: linkedClientValue("regularization", process.id),
    label: `${process.clientName || "Cliente sem nome"} | Regularização de imóvel`,
    clientName: process.clientName || "Cliente sem nome",
    record: process,
  }));
  return [...inss, ...regularizations].sort((a, b) => a.clientName.localeCompare(b.clientName));
}

function linkedClientValue(source, clientId) {
  return `${source || "inss"}:${clientId || ""}`;
}

function parseLinkedClientValue(value = "") {
  const [source, ...idParts] = String(value).split(":");
  if (source === "regularization") return { source, id: idParts.join(":") };
  if (source === "inss") return { source, id: idParts.join(":") };
  return { source: "inss", id: value };
}

function findLinkedClientRecord(valueOrId = "", source = "") {
  const parsed = source ? { source, id: valueOrId } : parseLinkedClientValue(valueOrId);
  if (parsed.source === "regularization") {
    const record = state.regularizationClients.find((process) => process.id === parsed.id);
    return record ? { source: "regularization", id: record.id, clientName: record.clientName || "Cliente sem nome", record } : null;
  }
  const record = state.clients.find((client) => client.id === parsed.id);
  return record ? { source: "inss", id: record.id, clientName: record.clientName || "Cliente sem nome", record } : null;
}

function linkedClientOptions() {
  return [
    { value: "", label: "Sem cliente vinculado" },
    ...linkedClientRecords().map((record) => ({ value: record.value, label: record.label })),
  ];
}

function openLinkedClientRecord(clientId, source = "inss") {
  if (source === "regularization") {
    openRegularizationDialog(clientId);
    return;
  }
  openClientById(clientId);
}

function taskWeekProgress(items, today = new Date()) {
  const days = weekDays(today);
  const start = days[0];
  const end = days[6];
  const startKey = localDateKey(start);
  const endKey = localDateKey(end);
  const tasks = items.filter((item) => item.kind.includes("Tarefa") && item.date >= startKey && item.date <= endKey);
  const month = (day) => day.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  return {
    total: tasks.length,
    completed: tasks.filter((item) => item.urgency === "done").length,
    period: start.getMonth() === end.getMonth()
      ? `${start.getDate()} a ${end.getDate()} ${month(end)}`
      : `${start.getDate()} ${month(start)} a ${end.getDate()} ${month(end)}`,
  };
}

function renderTaskOverview(items, allItems) {
  const today = localDateKey();
  const overdue = items.filter((item) => isOpenTaskBefore(item, today)).length;
  const dueToday = items.filter((item) => item.urgency !== "done" && item.date === today).length;
  const { total, completed, period } = taskWeekProgress(allItems);
  const percent = total ? Math.round(completed / total * 100) : 0;
  el.taskOverview.innerHTML = `
    <button class="task-stat overdue" type="button" data-jump-to-overdue-tasks>
      <span class="task-stat-heading"><span>Atrasadas</span>${overdue ? `<em>Requer ação</em>` : ""}</span>
      <strong>${overdue}</strong>
      <small>precisam de ação agora</small>
    </button>
    <article class="task-stat today">
      <span class="task-stat-heading"><span>Hoje</span></span>
      <strong>${dueToday}</strong>
      <small>vencem hoje</small>
    </article>
    <button class="task-stat task-week-stat" type="button" data-task-overview-week>
      <span class="task-stat-heading"><span>Esta semana</span>${total ? `<small class="task-week-percent">${percent}%</small>` : ""}</span>
      <span class="task-week-tally"><strong>${completed}</strong> <small>de ${total}</small></span>
      <progress aria-label="Tarefas concluídas nesta semana" value="${completed}" max="${total || 1}"></progress>
      <small>concluídas · ${escapeHtml(period)}</small>
    </button>
  `;
}

function taskCenterItems() {
  const clientItems = state.clients.flatMap((client) => {
    const tasks = (client.tasks || [])
      .filter((task) => task.visibility !== "admin" || currentUser.role === "admin")
      .map((task) => {
        const item = {
          id: task.id,
          source: "Administrativo",
          kind: "Tarefa",
          title: task.title || "Tarefa sem título",
          description: task.description || "",
          followUpNotes: task.followUpNotes || "",
          ownerId: task.ownerId,
          createdBy: task.createdBy || "",
          date: task.dueDate || "",
          status: localizeLabel(task.status || "Pendente"),
          priority: normalizeTaskPriority(task.priority),
          visibility: task.visibility || "team",
          recorrencia: task.recorrencia,
          proximaGerada: Boolean(task.proximaGerada),
          clientId: client.id,
          clientSource: "inss",
          clientName: client.clientName || "Cliente sem nome",
        };
        item.urgency = taskUrgency(item);
        return item;
      });

    const deadlines = (client.deadlines || []).map((deadline) => {
      const completed = isCompletedTaskStatus(deadline.status);
      const item = {
        id: deadline.id,
        source: "Administrativo",
        kind: "Prazo",
        title: deadline.title || "Prazo sem título",
        description: deadline.description || deadline.notes || "",
        ownerId: deadline.ownerId,
        date: deadline.date || "",
        status: completed ? "Concluído" : deadline.type || "Prazo",
        type: deadline.type || "Interno",
        priority: "Importante",
        clientId: client.id,
        clientName: client.clientName || "Cliente sem nome",
      };
      item.urgency = taskUrgency(item);
      return item;
    });

    return [...tasks, ...deadlines];
  });

  const regularizationItems = (state.regularizationClients || []).flatMap((process) => {
    const tasks = (process.tasks || [])
      .filter((task) => task.visibility !== "admin" || currentUser.role === "admin")
      .map((task) => {
        const item = {
          id: task.id,
          source: "Regularização",
          clientSource: "regularization",
          kind: "Tarefa",
          title: task.title || "Tarefa sem título",
          description: task.description || "",
          followUpNotes: task.followUpNotes || "",
          ownerId: task.ownerId,
          createdBy: task.createdBy || "",
          date: task.dueDate || "",
          status: localizeLabel(task.status || "Pendente"),
          priority: normalizeTaskPriority(task.priority),
          visibility: task.visibility || "team",
          recorrencia: task.recorrencia,
          proximaGerada: Boolean(task.proximaGerada),
          clientId: process.id,
          clientName: process.clientName || "Cliente sem nome",
        };
        item.urgency = taskUrgency(item);
        return item;
      });
    const deadlines = (process.deadlines || []).map((deadline) => {
      const item = {
        id: deadline.id,
        source: "Regularização",
        clientSource: "regularization",
        kind: "Prazo",
        title: deadline.title || "Prazo sem título",
        description: deadline.notes || "",
        ownerId: deadline.ownerId,
        createdBy: deadline.createdBy || "",
        date: deadline.date || "",
        status: deadline.status || "Pendente",
        priority: "Importante",
        clientId: process.id,
        clientName: process.clientName || "Cliente sem nome",
      };
      item.urgency = taskUrgency(item);
      return item;
    });
    return [...tasks, ...deadlines];
  });

  const internalItems = (state.internalTasks || [])
    .filter((task) => task.visibility !== "admin" || currentUser.role === "admin")
    .map((task) => {
      const marketingItem = task.marketingItemId
        ? state.marketingItems.find((item) => item.id === task.marketingItemId)
        : null;
      const item = {
        id: task.id,
        source: marketingItem ? "Marketing" : "Interno",
        kind: "Tarefa interna",
        title: task.title || "Tarefa interna sem título",
        description: task.description || "",
        followUpNotes: task.followUpNotes || "",
        ownerId: task.ownerId,
        createdBy: task.createdBy || "",
        date: task.dueDate || "",
        status: localizeLabel(task.status || "Pendente"),
        priority: normalizeTaskPriority(task.priority),
        visibility: task.visibility || "team",
        recorrencia: task.recorrencia,
        proximaGerada: Boolean(task.proximaGerada),
        internalTaskId: task.id,
        marketingItemId: marketingItem?.id || "",
        clientName: marketingItem?.title || (task.visibility === "admin" ? "Somente admin" : "Equipe interna"),
      };
      item.urgency = taskUrgency(item);
      return item;
    });

  const meetingItems = (state.meetings || []).map((meeting) => {
    const linkedClient = meeting.clientId ? findLinkedClientRecord(meeting.clientId, meeting.clientSource || "inss") : null;
    const item = {
      id: meeting.id,
      source: "Agenda",
      kind: "Reunião",
      title: meeting.title || "Reunião sem título",
      description: [
        meeting.time ? `Horário: ${meeting.time}${meeting.endTime ? ` às ${meeting.endTime}` : ""}` : "",
        meeting.format ? `Formato: ${meeting.format}` : "",
        meeting.participants ? `Participantes: ${meeting.participants}` : "",
        meeting.location ? `Local/link: ${meeting.location}` : "",
        meeting.description || "",
      ].filter(Boolean).join("\n"),
      ownerId: meeting.ownerId,
      createdBy: meeting.createdBy || "",
      date: meeting.date || "",
      status: "Reunião",
      priority: "Normal",
      internalMeetingId: meeting.id,
      clientId: meeting.clientId || "",
      clientSource: meeting.clientSource || "inss",
      clientName: linkedClient?.clientName || "Reunião",
    };
    item.urgency = taskUrgency(item);
    return item;
  });

  return [...clientItems, ...regularizationItems, ...internalItems, ...meetingItems];
}

function filterTaskCenterItems(items) {
  const query = normalize(el.taskSearchInput.value);
  const ownerId = el.taskOwnerFilter.value;
  const clientFilter = el.taskClientFilter?.value || "";
  const status = el.taskStatusFilter.value;

  return items
    .filter((item) => {
      const haystack = normalize([
        item.title,
        item.description,
        item.followUpNotes,
        item.clientName,
        item.kind,
        item.status,
        ownerName(item.ownerId),
        ownerName(item.createdBy),
        item.source,
        item.visibility,
      ].join(" "));
      const matchesQuery = !query || haystack.includes(query);
      const matchesOwner = (!ownerId || item.ownerId === ownerId) && (!taskMineOnly || item.ownerId === currentUser.id);
      const matchesClient =
        !clientFilter ||
        linkedClientValue(item.clientSource || "inss", item.clientId) === clientFilter ||
        item.clientId === clientFilter ||
        (clientFilter === "internal" && !item.clientId);
      const statusLabel = localizeLabel(item.status || "");
      const matchesStatus =
        !status ||
        item.urgency === status ||
        statusLabel === status ||
        (status === "open" && item.urgency !== "done") ||
        (status === "done" && item.urgency === "done");
      return matchesQuery && matchesOwner && matchesClient && matchesStatus;
    })
    .sort(taskItemSorter);
}

function taskPriorityRank(priority) {
  return { Urgente: 0, Importante: 1, Normal: 2 }[normalizeTaskPriority(priority)] ?? 2;
}

function taskItemSorter(a, b) {
  const order = { overdue: 0, waiting: 1, today: 2, upcoming: 3, "no-date": 4, done: 5 };
  const orderDiff = order[a.urgency] - order[b.urgency];
  if (orderDiff) return orderDiff;
  const priorityDiff = taskPriorityRank(a.priority) - taskPriorityRank(b.priority);
  if (priorityDiff) return priorityDiff;
  if (!a.date && !b.date) return a.clientName.localeCompare(b.clientName);
  if (!a.date) return 1;
  if (!b.date) return -1;
  const dateDiff = a.date.localeCompare(b.date);
  if (dateDiff) return dateDiff;
  return (a.title || "").localeCompare(b.title || "");
}

function renderTaskCalendarCard(item, compact = false, options = {}) {
  const ownerClass = taskOwnerClass(item.ownerId);
  const key = taskItemKey(item);
  const expanded = expandedTaskCardIds.has(key) && !compact;
  const showDate = options.showDate === true;
  const statusLabel = localizeLabel(item.status || (item.kind.includes("Tarefa") ? "Pendente" : item.kind));
  const statusControl = item.kind.includes("Tarefa")
    ? `<select class="task-status-select" data-center-task-status="${item.id}" data-task-source="${item.internalTaskId ? "internal" : "client"}" data-client-id="${item.clientId || ""}" data-client-source="${item.clientSource || "inss"}" data-task-id="${item.id}">${taskStatusOptions(statusLabel)}</select>`
    : `<span class="task-type-pill">${escapeHtml(statusLabel)}</span>`;
  const sourceClass = item.visibility === "admin" ? " admin-only" : "";
  const priority = normalizeTaskPriority(item.priority);
  const actionControl = item.internalTaskId
    ? `<div class="inline-actions task-row-actions">
        ${item.marketingItemId ? `<button class="icon-button" type="button" data-open-task-marketing="${escapeAttr(item.marketingItemId)}" title="Abrir conteúdo" aria-label="Abrir conteúdo"><i data-lucide="megaphone"></i></button>` : ""}
        <button class="icon-button" type="button" data-edit-internal-task="${item.internalTaskId}" title="Editar tarefa" aria-label="Editar tarefa"><i data-lucide="pencil"></i></button>
        <button class="icon-button" type="button" data-remove-internal-task="${item.internalTaskId}" title="Remover tarefa" aria-label="Remover tarefa interna"><i data-lucide="trash-2"></i></button>
      </div>`
    : item.internalMeetingId
      ? `<div class="inline-actions task-row-actions">
          <button class="icon-button" type="button" data-edit-meeting="${item.internalMeetingId}" title="Editar reunião" aria-label="Editar reunião"><i data-lucide="pencil"></i></button>
          <button class="icon-button" type="button" data-remove-meeting="${item.internalMeetingId}" title="Remover reunião" aria-label="Remover reunião"><i data-lucide="trash-2"></i></button>
        </div>`
    : `<button class="icon-button" type="button" data-open-task-client="${item.clientId}" data-client-source="${item.clientSource || "inss"}" title="Abrir card do cliente" aria-label="Abrir card do cliente"><i data-lucide="external-link"></i></button>`;

  return `
    <article class="task-calendar-card ${taskTypeClass(item)} priority-${normalize(priority)} status-${taskStatusClass(statusLabel)} ${item.urgency} ${ownerClass} ${compact ? "compact" : ""} ${expanded ? "expanded" : ""}" data-toggle-task-card="${escapeAttr(key)}">
      <div class="task-main">
        <div class="task-badges">
          <span class="task-kind">${item.kind}</span>
          <span class="task-source${sourceClass}">${item.visibility === "admin" ? "Somente admin" : escapeHtml(item.source)}</span>
          <span class="priority-pill">${escapeHtml(priority)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.clientName)}</p>
      </div>
      <div class="task-card-summary">
        <span class="task-owner-chip"><i data-lucide="user-check"></i>${escapeHtml(ownerName(item.ownerId))}</span>
        <span class="task-status-pill">${escapeHtml(statusLabel)}</span>
        <span class="urgency-pill">${urgencyLabel(item.urgency)}</span>
        ${showDate && item.date ? `<span class="task-date-chip"><i data-lucide="calendar"></i>${formatDate(item.date)}</span>` : ""}
        ${taskRecurrenceBadge(item.recorrencia)}
      </div>
      ${
        compact
          ? ""
          : `<div class="task-card-details" ${expanded ? "" : "hidden"}>
              ${item.description ? `<p class="task-description">${escapeHtml(item.description)}</p>` : ""}
              ${item.followUpNotes ? `<p class="task-follow-up"><strong>Anotação:</strong> ${escapeHtml(item.followUpNotes)}</p>` : ""}
              ${item.createdBy ? `<div class="task-detail"><i data-lucide="user-plus"></i>Criada por ${escapeHtml(ownerName(item.createdBy))}</div>` : ""}
              <div class="task-detail"><i data-lucide="calendar"></i>${item.date ? formatDate(item.date) : "Sem prazo"}</div>
              <div class="task-detail">${statusControl}</div>
              ${actionControl}
            </div>`
      }
    </article>
  `;
}

function bindTaskWeekDragAndDrop() {
  const board = el.taskCenterList.querySelector(".task-week-board");
  if (!board) return;

  let card = null;
  let target = null;
  const findColumn = (event) => {
    const column = event.target.closest("[data-task-drop-date]");
    return column && column !== card?.closest("[data-task-drop-date]") ? column : null;
  };
  const highlight = (column) => {
    if (column === target) return;
    target?.classList.remove("is-drop-target");
    target = column;
    target?.classList.add("is-drop-target");
  };
  const clear = () => {
    highlight(null);
    card?.classList.remove("is-dragging");
    card = null;
    board.classList.remove("is-dragging");
  };

  board.addEventListener("dragstart", (event) => {
    const source = event.target.closest("[data-task-drag-key]");
    if (source !== event.target || !event.dataTransfer) return;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", source.dataset.taskDragKey);
    card = source;
    card.classList.add("is-dragging");
    board.classList.add("is-dragging");
  });
  board.addEventListener("dragover", (event) => {
    if (!card) return;
    const column = findColumn(event);
    highlight(column);
    if (!column) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  });
  board.addEventListener("dragleave", (event) => {
    if (target && !target.contains(event.relatedTarget)) highlight(null);
  });
  board.addEventListener("drop", (event) => {
    if (!card) return;
    event.preventDefault();
    const key = card.dataset.taskDragKey;
    const date = findColumn(event)?.dataset.taskDropDate;
    clear();
    if (date) rescheduleWeekTask(key, date);
  });
  board.addEventListener("dragend", clear);
}

function rescheduleWeekTask(key, date) {
  if (!weekDays(activeTaskDate).some((day) => localDateKey(day) === date)) return false;
  const item = taskItemFromKey(key);
  const context = taskRecordContext(item);
  if (context?.kind !== "task" || context.record.dueDate === date) return false;

  const scrollLeft = el.taskCenterList.querySelector(".task-week-scroll")?.scrollLeft || 0;
  changeTaskDueDate(item, context, date);
  renderTaskCenter();
  const scroll = el.taskCenterList.querySelector(".task-week-scroll");
  if (scroll) scroll.scrollLeft = scrollLeft;
  renderUpdates();
  return true;
}

function changeTaskDueDate(item, context, date, options) {
  const previousDate = context.record.dueDate;
  const change = previousDate
    ? `Prazo alterado de ${formatDate(previousDate)} para ${formatDate(date)}`
    : `Prazo alterado para ${formatDate(date)}`;
  applyTaskDetailChanges(item, context, { dueDate: date }, [change], options);
}

function taskItemKey(item = {}) {
  if (item.internalTaskId) return `internal-task:${item.internalTaskId}`;
  if (item.internalMeetingId) return `meeting:${item.internalMeetingId}`;
  return `client:${item.clientSource || "inss"}:${item.clientId || "none"}:${item.kind}:${item.id}`;
}

function taskItemFromKey(key) {
  return taskCenterItems().find((item) => taskItemKey(item) === key) || null;
}

function taskRecordContext(item) {
  if (!item) return null;
  if (item.internalTaskId) {
    const record = state.internalTasks.find((task) => task.id === item.internalTaskId);
    return record ? { record, kind: "task", client: null, clientSource: "" } : null;
  }
  if (item.internalMeetingId) {
    const record = state.meetings.find((meeting) => meeting.id === item.internalMeetingId);
    return record ? { record, kind: "meeting", client: null, clientSource: "" } : null;
  }
  const linked = findLinkedClientRecord(item.clientId, item.clientSource || "inss");
  if (!linked) return null;
  const collection = item.kind === "Prazo" ? linked.record.deadlines : linked.record.tasks;
  const record = (collection || []).find((candidate) => candidate.id === item.id);
  return record ? {
    record,
    kind: item.kind === "Prazo" ? "deadline" : "task",
    client: linked.record,
    clientSource: linked.source,
  } : null;
}

function openTaskCenterItem(key) {
  const item = taskItemFromKey(key);
  if (!item) return;
  if (item.internalMeetingId) {
    openMeetingDialog(item.internalMeetingId);
    return;
  }
  if (item.kind === "Prazo") {
    if (item.clientId) openLinkedClientRecord(item.clientId, item.clientSource || "inss");
    return;
  }
  openTaskDetailDrawer(key);
}

function taskDrawerDraftFromRecord(record = {}) {
  return {
    description: record.description || "",
    ownerId: record.ownerId || currentUser.id,
    dueDate: record.dueDate || "",
    priority: normalizeTaskPriority(record.priority),
  };
}

function openTaskDetailDrawer(key) {
  const item = taskItemFromKey(key);
  const context = taskRecordContext(item);
  if (!item || context?.kind !== "task") return;
  context.record.annotations = normalizeTaskAnnotations(context.record, context.record.id);
  context.record.history = normalizeTaskHistory(context.record, context.record.id);
  activeTaskDrawerKey = key;
  activeTaskDrawerDraft = taskDrawerDraftFromRecord(context.record);
  el.taskDetailOverlay.hidden = false;
  document.body.classList.add("task-detail-open");
  renderTaskDetailDrawer();
  requestAnimationFrame(() => el.taskDetailDrawer.querySelector("[data-close-task-drawer]")?.focus());
}

function closeTaskDetailDrawer() {
  if (!el.taskDetailOverlay) return;
  el.taskDetailOverlay.hidden = true;
  document.body.classList.remove("task-detail-open");
  activeTaskDrawerKey = "";
  activeTaskDrawerDraft = null;
  el.taskDetailDrawer.innerHTML = "";
}

function taskDrawerIsDirty(record) {
  if (!record || !activeTaskDrawerDraft) return false;
  return ["description", "ownerId", "dueDate", "priority"].some((field) => {
    const current = field === "priority" ? normalizeTaskPriority(record[field]) : String(record[field] || "");
    const draft = field === "priority" ? normalizeTaskPriority(activeTaskDrawerDraft[field]) : String(activeTaskDrawerDraft[field] || "");
    return current !== draft;
  });
}

function taskDrawerRelativeDate(dateValue) {
  if (!dateValue) return { text: "Sem prazo", overdue: false };
  const difference = taskDayDistance(dateValue);
  if (difference === 0) return { text: "Hoje", overdue: false };
  if (difference === 1) return { text: "Amanhã", overdue: false };
  if (difference > 1) return { text: `em ${difference} dias`, overdue: false };
  const lateDays = Math.abs(difference);
  return { text: `${lateDays} ${lateDays === 1 ? "dia" : "dias"} de atraso`, overdue: true };
}

function taskDrawerDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.toLocaleDateString("pt-BR")} · ${date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
}

function taskDrawerHistoryDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

function renderTaskDetailDrawer() {
  const item = taskItemFromKey(activeTaskDrawerKey);
  const context = taskRecordContext(item);
  if (!item || context?.kind !== "task") {
    closeTaskDetailDrawer();
    return;
  }
  const task = context.record;
  if (!activeTaskDrawerDraft) activeTaskDrawerDraft = taskDrawerDraftFromRecord(task);
  const completed = isCompletedTaskStatus(task.status);
  const recurrence = TASK_RECURRENCE.normalize(task.recorrencia);
  const priority = normalizeTaskPriority(activeTaskDrawerDraft.priority);
  const relativeDate = taskDrawerRelativeDate(activeTaskDrawerDraft.dueDate);
  const annotations = [...(task.annotations || [])].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  const history = [...(task.history || [])].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  const dirty = taskDrawerIsDirty(task);
  const validDate = isValidTaskDueDate(activeTaskDrawerDraft.dueDate);
  const topChips = [
    priority !== "Normal" ? `<span class="task-drawer-chip priority">${escapeHtml(priority)}</span>` : "",
    recurrence ? `<span class="task-drawer-chip recurrence"><i data-lucide="refresh-cw"></i>${escapeHtml(TASK_RECURRENCE.shortLabel(recurrence))}</span>` : "",
    task.visibility === "admin" ? `<span class="task-drawer-chip admin">Somente admin</span>` : "",
    completed ? `<span class="task-drawer-chip completed"><i data-lucide="check"></i>Concluída</span>` : "",
  ].filter(Boolean).join("");
  const clientLabel = context.client?.clientName || taskItemContext(item);
  const completionLabel = completed ? "Reabrir tarefa" : "Marcar como concluída";

  el.taskDetailDrawer.innerHTML = `
    <header class="task-drawer-header">
      <div class="task-drawer-heading-copy">
        ${topChips ? `<div class="task-drawer-chips">${topChips}</div>` : ""}
        <h2>${escapeHtml(task.title || item.title)}</h2>
      </div>
      <button class="icon-button" type="button" data-close-task-drawer aria-label="Fechar painel"><i data-lucide="x"></i></button>
    </header>
    <div class="task-drawer-scroll">
      <div class="task-drawer-actions${context.client ? " has-client" : ""}">
        ${context.client ? `<button class="task-drawer-primary-action" type="button" data-task-drawer-open-client>
          <i data-lucide="external-link" aria-hidden="true"></i>Abrir card
        </button>` : ""}
        <button class="${context.client ? "icon-button task-drawer-complete-compact" : `task-drawer-primary-action${completed ? " completed" : ""}`}" type="button" data-task-drawer-complete title="${completionLabel}" aria-label="${completionLabel}">
          <i data-lucide="${completed ? "rotate-ccw" : "check"}" aria-hidden="true"></i>${context.client ? "" : completionLabel}
        </button>
      </div>

      <section class="task-drawer-section">
        <h3>Descrição</h3>
        <textarea class="task-drawer-description" rows="3" maxlength="2000" data-task-drawer-description placeholder="Descreva o que precisa ser feito">${escapeHtml(activeTaskDrawerDraft.description)}</textarea>
      </section>

      <section class="task-drawer-settings">
        <div class="task-drawer-setting-row">
          <span>Cliente</span>
          <div class="task-drawer-setting-value task-drawer-client-value">
            <strong>${escapeHtml(clientLabel)}</strong>
          </div>
        </div>
        <div class="task-drawer-setting-row">
          <span>Responsável</span>
          <div class="task-drawer-choice-row">
            ${activeTeamUsers().map((user) => `<button class="task-drawer-person ${activeTaskDrawerDraft.ownerId === user.id ? "active" : ""}" type="button" data-task-drawer-owner="${escapeAttr(user.id)}"><i>${escapeHtml(userInitials(user.name))}</i>${escapeHtml(user.name)}</button>`).join("")}
          </div>
        </div>
        <div class="task-drawer-setting-row">
          <span>Prazo <span class="task-required-mark" aria-hidden="true">*</span></span>
          <div class="task-drawer-date-row">
            <input type="date" required aria-label="Prazo" aria-invalid="${!validDate}" value="${escapeAttr(activeTaskDrawerDraft.dueDate)}" data-task-drawer-date />
            <small class="${relativeDate.overdue ? "overdue" : ""}" data-task-drawer-date-hint>${escapeHtml(relativeDate.text)}</small>
          </div>
        </div>
        ${task.startDate ? `<div class="task-drawer-setting-row readonly"><span>Início</span><strong>${escapeHtml(formatDate(task.startDate))}</strong></div>` : ""}
        ${task.monthlyRoutine ? `<div class="task-drawer-setting-row readonly"><span>Competência</span><strong>${escapeHtml(task.monthlyRoutine.competence.slice(5) + "/" + task.monthlyRoutine.competence.slice(0, 4))}</strong></div>` : ""}
        <div class="task-drawer-setting-row">
          <span>Prioridade</span>
          <div class="task-drawer-choice-row">
            ${taskPriorityValues().map((value) => `<button class="task-drawer-choice ${priority === value ? "active" : ""}" type="button" data-task-drawer-priority="${escapeAttr(value)}">${escapeHtml(value)}</button>`).join("")}
          </div>
        </div>
        <div class="task-drawer-setting-row readonly">
          <span>Repetição</span>
          <strong>${escapeHtml(task.monthlyRoutine ? "Ciclo mensal por competência" : recurrence ? TASK_RECURRENCE.fullLabel(recurrence) : "Não repete")}</strong>
        </div>
        <div class="task-drawer-setting-row readonly">
          <span>Visibilidade</span>
          <strong>${task.visibility === "admin" ? "Somente admin" : "Equipe"}</strong>
        </div>
      </section>

      <section class="task-drawer-section task-drawer-follow-up">
        <div class="task-drawer-section-title">
          <h3>Acompanhamento</h3>
          <small>${annotations.length ? `${annotations.length} registro${annotations.length === 1 ? "" : "s"}` : "nenhum registro ainda"}</small>
        </div>
        <div class="task-drawer-composer">
          ${taskOwnerAvatar(currentUser.id)}
          <div>
            <textarea rows="2" maxlength="1200" data-task-drawer-note placeholder="Registre um andamento, combinado ou pendência"></textarea>
            <button type="button" data-task-drawer-register-note disabled>Registrar</button>
          </div>
        </div>
        <div class="task-drawer-annotations">
          ${annotations.map((annotation) => `
            <article>
              ${taskOwnerAvatar(annotation.authorId)}
              <div>
                <p><strong>${escapeHtml(ownerName(annotation.authorId))}</strong>${annotation.createdAt ? ` · ${escapeHtml(taskDrawerDateTime(annotation.createdAt))}` : ""}</p>
                <div>${escapeHtml(annotation.text)}</div>
              </div>
            </article>
          `).join("")}
        </div>
        <div class="task-drawer-history">
          ${history.map((entry) => `<p>${entry.createdAt ? `${escapeHtml(taskDrawerHistoryDate(entry.createdAt))} · ` : ""}${escapeHtml(entry.text)}${entry.actorId ? ` por ${escapeHtml(ownerName(entry.actorId))}` : ""}</p>`).join("")}
          <p>Criada por ${escapeHtml(ownerName(task.createdBy || task.ownerId))}${task.createdAt ? ` em ${escapeHtml(new Date(task.createdAt).toLocaleDateString("pt-BR"))}` : ""}</p>
        </div>
      </section>
    </div>
    <footer class="task-drawer-footer ${dirty ? "dirty" : ""}">
      <button class="task-drawer-delete" type="button" data-task-drawer-delete><i data-lucide="trash-2"></i>Excluir</button>
      <div>
        <span data-task-drawer-unsaved ${dirty ? "" : "hidden"}>Alterações não salvas</span>
        <button class="task-drawer-save" type="button" data-task-drawer-save ${dirty && validDate ? "" : "disabled"}><i data-lucide="check"></i>${!validDate ? "Defina o prazo" : dirty ? "Salvar alterações" : "Salvo"}</button>
      </div>
    </footer>
  `;
  bindTaskDetailDrawerActions();
  refreshIcons();
}

function resizeTaskDrawerDescription() {
  const textarea = el.taskDetailDrawer?.querySelector("[data-task-drawer-description]");
  if (!textarea) return;
  textarea.style.height = "auto";
  textarea.style.height = `${textarea.scrollHeight}px`;
}

function updateTaskDrawerDirtyUi() {
  const context = taskRecordContext(taskItemFromKey(activeTaskDrawerKey));
  const dirty = taskDrawerIsDirty(context?.record);
  const footer = el.taskDetailDrawer?.querySelector(".task-drawer-footer");
  const note = el.taskDetailDrawer?.querySelector("[data-task-drawer-unsaved]");
  const save = el.taskDetailDrawer?.querySelector("[data-task-drawer-save]");
  const validDate = isValidTaskDueDate(activeTaskDrawerDraft?.dueDate);
  footer?.classList.toggle("dirty", dirty);
  if (note) note.hidden = !dirty;
  if (save) {
    save.disabled = !dirty || !validDate;
    save.innerHTML = `<i data-lucide="check"></i>${!validDate ? "Defina o prazo" : dirty ? "Salvar alterações" : "Salvo"}`;
  }
  refreshIcons();
}

function bindTaskDetailDrawerActions() {
  el.taskDetailDrawer.querySelector("[data-close-task-drawer]")?.addEventListener("click", closeTaskDetailDrawer);
  el.taskDetailDrawer.querySelector("[data-task-drawer-complete]")?.addEventListener("click", () => toggleTaskCenterItemCompletion(activeTaskDrawerKey));
  el.taskDetailDrawer.querySelector("[data-task-drawer-open-client]")?.addEventListener("click", () => {
    const item = taskItemFromKey(activeTaskDrawerKey);
    if (!item?.clientId) return;
    const record = taskRecordContext(item)?.record;
    const note = el.taskDetailDrawer.querySelector("[data-task-drawer-note]");
    if ((taskDrawerIsDirty(record) || note?.value.trim()) && !confirm("Há alterações não salvas nesta tarefa. Abrir o card sem salvar?")) return;
    closeTaskDetailDrawer();
    openLinkedClientRecord(item.clientId, item.clientSource || "inss");
  });
  const description = el.taskDetailDrawer.querySelector("[data-task-drawer-description]");
  description?.addEventListener("input", () => {
    activeTaskDrawerDraft.description = description.value;
    resizeTaskDrawerDescription();
    updateTaskDrawerDirtyUi();
  });
  const date = el.taskDetailDrawer.querySelector("[data-task-drawer-date]");
  const updateDate = () => {
    activeTaskDrawerDraft.dueDate = date.value;
    date.setAttribute("aria-invalid", String(!isValidTaskDueDate(date.value)));
    const relative = taskDrawerRelativeDate(date.value);
    const hint = el.taskDetailDrawer.querySelector("[data-task-drawer-date-hint]");
    hint.textContent = relative.text;
    hint.classList.toggle("overdue", relative.overdue);
    updateTaskDrawerDirtyUi();
  };
  date?.addEventListener("input", updateDate);
  date?.addEventListener("change", updateDate);
  el.taskDetailDrawer.querySelectorAll("[data-task-drawer-owner]").forEach((button) => {
    button.addEventListener("click", () => {
      activeTaskDrawerDraft.ownerId = button.dataset.taskDrawerOwner;
      renderTaskDetailDrawer();
    });
  });
  el.taskDetailDrawer.querySelectorAll("[data-task-drawer-priority]").forEach((button) => {
    button.addEventListener("click", () => {
      activeTaskDrawerDraft.priority = button.dataset.taskDrawerPriority;
      renderTaskDetailDrawer();
    });
  });
  const note = el.taskDetailDrawer.querySelector("[data-task-drawer-note]");
  const register = el.taskDetailDrawer.querySelector("[data-task-drawer-register-note]");
  note?.addEventListener("input", () => {
    register.disabled = !note.value.trim();
  });
  register?.addEventListener("click", () => registerTaskDrawerAnnotation(note.value));
  el.taskDetailDrawer.querySelector("[data-task-drawer-save]")?.addEventListener("click", saveTaskDrawerChanges);
  el.taskDetailDrawer.querySelector("[data-task-drawer-delete]")?.addEventListener("click", deleteTaskDrawerTask);
  resizeTaskDrawerDescription();
}

function appendTaskHistory(task, text, now = new Date().toISOString()) {
  task.history = Array.isArray(task.history) ? task.history : [];
  task.history.push({ id: id(), text, actorId: currentUser.id, createdAt: now });
}

function registerTaskDrawerAnnotation(text) {
  const value = String(text || "").trim();
  const item = taskItemFromKey(activeTaskDrawerKey);
  const context = taskRecordContext(item);
  if (!value || context?.kind !== "task") return;
  const now = new Date().toISOString();
  context.record.annotations = Array.isArray(context.record.annotations) ? context.record.annotations : [];
  context.record.annotations.push({ id: id(), text: value, authorId: currentUser.id, createdAt: now });
  context.record.updatedAt = now;
  if (context.client) {
    context.client.updatedAt = now;
    addHistoryEntry(context.client, "Acompanhamento de tarefa registrado", [`${context.record.title}: ${value}`]);
  }
  recordActivity("task", `Registrou acompanhamento: ${context.record.title || "Tarefa sem título"}.`, value, taskActivityOptions(context.record, {
    internalTaskId: item.internalTaskId || "",
    clientId: item.clientId || "",
    clientSource: item.clientSource || "inss",
    clientName: item.clientName || "",
    visibility: context.record.visibility,
  }));
  saveState();
  renderTaskDetailDrawer();
  renderUpdates();
}

function saveTaskDrawerChanges() {
  const item = taskItemFromKey(activeTaskDrawerKey);
  const context = taskRecordContext(item);
  if (context?.kind !== "task" || !isValidTaskDueDate(activeTaskDrawerDraft?.dueDate)) return;
  const task = context.record;
  const changes = [];
  if (String(task.description || "") !== String(activeTaskDrawerDraft.description || "")) changes.push("Descrição atualizada");
  if (String(task.dueDate || "") !== String(activeTaskDrawerDraft.dueDate || "")) {
    changes.push(`Prazo alterado para ${formatDate(activeTaskDrawerDraft.dueDate)}`);
  }
  if (String(task.ownerId || "") !== String(activeTaskDrawerDraft.ownerId || "")) changes.push(`Responsável alterado para ${ownerName(activeTaskDrawerDraft.ownerId)}`);
  if (normalizeTaskPriority(task.priority) !== normalizeTaskPriority(activeTaskDrawerDraft.priority)) changes.push(`Prioridade alterada para ${normalizeTaskPriority(activeTaskDrawerDraft.priority)}`);
  if (!changes.length) return;

  applyTaskDetailChanges(item, context, {
    description: activeTaskDrawerDraft.description || "",
    ownerId: activeTaskDrawerDraft.ownerId || currentUser.id,
    dueDate: activeTaskDrawerDraft.dueDate,
    priority: normalizeTaskPriority(activeTaskDrawerDraft.priority),
  }, changes);
  activeTaskDrawerDraft = taskDrawerDraftFromRecord(task);
  renderTaskCenter();
  renderTaskDetailDrawer();
  renderUpdates();
}

function applyTaskDetailChanges(item, context, updates, changes, { deferSave = false } = {}) {
  const task = context.record;
  const previous = { ...task };
  const now = new Date().toISOString();
  Object.assign(task, updates, { updatedAt: now });
  changes.forEach((change) => appendTaskHistory(task, change, now));
  if (context.client) {
    context.client.updatedAt = now;
    addHistoryEntry(context.client, "Tarefa atualizada", taskHistoryChanges(previous, task));
  }
  recordActivity("task", `Atualizou tarefa: ${task.title || "Tarefa sem título"}.`, changes.join(" · "), taskActivityOptions(task, {
    internalTaskId: item.internalTaskId || "",
    clientId: item.clientId || "",
    clientSource: item.clientSource || "inss",
    clientName: item.clientName || "",
    visibility: task.visibility,
  }));
  if (!deferSave) saveState();
}

function toggleTaskCenterItemCompletion(key) {
  const item = taskItemFromKey(key);
  const context = taskRecordContext(item);
  if (!item || !context || context.kind === "meeting") return;
  const record = context.record;
  const completed = isCompletedTaskStatus(record.status);
  const now = new Date().toISOString();
  const nextStatus = completed ? "Pendente" : context.kind === "deadline" ? "Concluído" : "Concluída";
  record.status = nextStatus;
  record.completedAt = completed ? null : now;
  record.updatedAt = now;
  if (context.kind === "task") {
    appendTaskHistory(record, completed ? "Tarefa reaberta" : "Tarefa concluída", now);
    if (!completed) createNextRecurringTask(record, context.client ? { client: context.client, clientSource: context.clientSource } : {});
  }
  if (context.client) {
    context.client.updatedAt = now;
    addHistoryEntry(context.client, completed ? "Tarefa reaberta" : "Tarefa concluída", [
      `${completed ? "Reabriu" : "Concluiu"} ${context.kind === "deadline" ? "o prazo" : "a tarefa"} “${record.title || "Sem título"}”${completed ? ", deixando a etapa pendente" : ""}.`,
    ]);
  }
  recordActivity(context.kind === "deadline" ? "deadline" : "task", `${completed ? "Reabriu" : "Concluiu"} ${context.kind === "deadline" ? "prazo" : "tarefa"}: ${record.title || "Sem título"}.`, "", taskActivityOptions(record, {
    internalTaskId: item.internalTaskId || "",
    clientId: item.clientId || "",
    clientSource: item.clientSource || "inss",
    clientName: item.clientName || "",
    visibility: record.visibility,
  }));
  saveState();
  renderMetrics();
  renderClients();
  renderTaskCenter();
  renderUpdates();
  if (activeTaskDrawerKey === key && context.kind === "task") {
    activeTaskDrawerDraft = taskDrawerDraftFromRecord(record);
    renderTaskDetailDrawer();
  }
}

function deleteTaskDrawerTask() {
  const item = taskItemFromKey(activeTaskDrawerKey);
  const context = taskRecordContext(item);
  if (!item || context?.kind !== "task") return;
  if (!confirm(`Excluir a tarefa “${context.record.title || "Sem título"}”?`)) return;
  if (item.internalTaskId) {
    state.internalTasks = state.internalTasks.filter((task) => task.id !== item.internalTaskId);
  } else if (context.client) {
    context.client.tasks = (context.client.tasks || []).filter((task) => task.id !== item.id);
    context.client.updatedAt = new Date().toISOString();
    addHistoryEntry(context.client, "Tarefa removida", [context.record.title || "Tarefa sem título"]);
  }
  recordActivity("task", `Removeu tarefa: ${context.record.title || "Tarefa sem título"}.`, "", taskActivityOptions(context.record, {
    internalTaskId: item.internalTaskId || "",
    clientId: item.clientId || "",
    clientSource: item.clientSource || "inss",
    clientName: item.clientName || "",
    visibility: context.record.visibility,
  }));
  saveState();
  closeTaskDetailDrawer();
  renderMetrics();
  renderClients();
  renderTaskCenter();
  renderUpdates();
}

function taskTypeClass(item = {}) {
  if (item.visibility === "admin") return "task-type-admin";
  if (item.internalTaskId) return "task-type-internal";
  if (item.internalMeetingId) return "task-type-meeting";
  if (item.kind === "Prazo") return "task-type-deadline";
  return "task-type-client";
}

function taskStatusClass(status) {
  return normalize(status || "pendente").replace(/[^a-z0-9]+/g, "-");
}

function taskOwnerClass(userId) {
  if (userId === fixedUserIds.mayssa) return "owner-mayssa";
  if (userId === fixedUserIds.contato) return "owner-camilli";
  return "owner-other";
}

function destinationLabel(client = {}) {
  return client.destination || "Obra sem destinação informada";
}

function renderClients() {
  const clients = filteredClients();
  renderCompactClients(clients);

  renderClientQuickFilters();
  document.querySelectorAll("[data-open-client]").forEach((card) => {
    card.addEventListener("click", () => openClientById(card.dataset.openClient));
  });
  refreshIcons();
}

function renderClientQuickFilters() {
  document.querySelectorAll("[data-client-quick-filter], [data-client-metric-filter]").forEach((button) => {
    const filter = button.dataset.clientQuickFilter || button.dataset.clientMetricFilter || "active";
    const isActive = filter === activeClientQuickFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function groupedActivitiesByDay(activities) {
  return activities.reduce((groups, activity) => {
    const key = activityDayKey(activity.createdAt);
    const existing = groups.find(([day]) => day === key);
    if (existing) existing[1].push(activity);
    else groups.push([key, [activity]]);
    return groups;
  }, []);
}

function compactUpdateActivitiesForFeed(activities) {
  return activities.reduce((compacted, activity) => {
    const previous = compacted.at(-1);
    const previousMember = previous?._groupActivities?.at(-1) || previous;
    if (!previous || !canGroupMonthlyActivities(previousMember, activity)) {
      compacted.push(activity);
      return compacted;
    }

    const members = [...(previous._groupActivities || [previous]), activity];
    const allRead = members.every(activityIsRead);
    const readBy = allRead
      ? [...new Set([...(previous.readBy || []), currentUser.id])]
      : (previous.readBy || []).filter((userId) => userId !== currentUser.id);
    const action = normalize(updateActivityAction(previous));
    const title = action === "criou"
      ? `Criou controles mensais em ${previous.clientName || "cliente"}.`
      : `Atualizou controles mensais em ${previous.clientName || "cliente"}.`;
    compacted[compacted.length - 1] = {
      ...previous,
      title,
      detail: members.flatMap((item) => {
        const lines = activityDetailLines(item);
        return item.changeCount > 1 ? lines : lines.slice(0, 1);
      }).join("\n"),
      groupCount: members.reduce((total, item) => total + updateActivityWeight(item), 0),
      readBy,
      _groupActivities: members,
      _groupActivityIds: members.map((item) => item.id),
    };
    return compacted;
  }, []);
}

function canGroupMonthlyActivities(first = {}, second = {}) {
  if (updateActivityCategory(first) !== "monthly" || updateActivityCategory(second) !== "monthly") return false;
  if (activityDayKey(first.createdAt) !== activityDayKey(second.createdAt)) return false;
  if (first.actorId !== second.actorId || first.clientId !== second.clientId) return false;
  if (normalize(updateActivityAction(first)) !== normalize(updateActivityAction(second))) return false;
  const elapsed = Math.abs(new Date(first.createdAt).getTime() - new Date(second.createdAt).getTime());
  return Number.isFinite(elapsed) && elapsed <= 10 * 60 * 1000;
}

function updateActivityIds(activity = {}) {
  const ids = activity._groupActivityIds || [activity.id];
  return ids.filter(Boolean).join(",");
}

function updateDayGroup(day, activities) {
  const collapsed = isDefaultOpenUpdateDay(day) ? collapsedUpdateDays.has(day) : !expandedPastUpdateDays.has(day);
  const count = activities.reduce((total, activity) => total + updateActivityWeight(activity), 0);
  const countLabel = `${count} ${count === 1 ? "atualização" : "atualizações"}`;
  return `
    <section class="update-day-group ${collapsed ? "collapsed" : ""}">
      <div class="update-day-heading">
        <button class="update-day-toggle" type="button" data-toggle-update-day="${escapeAttr(day)}" aria-expanded="${!collapsed}">
          <i data-lucide="${collapsed ? "chevron-right" : "chevron-down"}"></i>
          <span>${escapeHtml(activityDayLabel(day))}</span>
        </button>
        <span>${countLabel}</span>
      </div>
      <div class="update-day-timeline" ${collapsed ? "hidden" : ""}>
        ${activities.map(updateTimelineItem).join("")}
      </div>
    </section>
  `;
}

function isDefaultOpenUpdateDay(day) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  return day === activityDayKey(today) || day === activityDayKey(yesterday);
}

function updateTimelineItem(activity) {
  const unread = !activityIsRead(activity);
  const displayType = updateActivityCategory(activity);
  const importanceReason = activityImportanceReason(activity);
  const priorityClass = importanceReason ? "update-priority" : "";
  const expanded = expandedUpdateIds.has(activity.id);
  const detailHtml = renderUpdateDetail(activity);
  const hasDetails = activityDetailLines(activity).length > 0;
  const batchSummary = updateActivityBatchSummary(activity);
  const activityIds = updateActivityIds(activity);
  return `
    <article class="update-item ${unread ? "unread" : ""} ${expanded ? "expanded" : ""} ${priorityClass} update-type-${displayType}" data-activity="${escapeAttr(activity.id)}">
      <div class="update-time">
        <strong>${activityTimeLabel(activity.createdAt)}</strong>
      </div>
      <div class="update-icon"><i data-lucide="${activityIcon(displayType)}"></i></div>
      <div class="update-content">
        <div class="update-meta">
          <span class="update-type-pill">${escapeHtml(activityTypeLabel(displayType))}</span>
          <span class="update-actor">por ${escapeHtml(ownerName(activity.actorId))}</span>
          ${importanceReason ? `<span class="update-importance-reason"><i data-lucide="star"></i>${escapeHtml(importanceReason)}</span>` : ""}
        </div>
        <h3>${renderUpdateActivityTitle(activity)}</h3>
        ${batchSummary ? `<p class="update-batch-summary">${escapeHtml(batchSummary)}</p>` : ""}
        ${detailHtml}
      </div>
      <div class="inline-actions update-actions">
        ${unread ? `<button class="update-unread-dot" type="button" data-mark-activity-read="${escapeAttr(activity.id)}" data-activity-ids="${escapeAttr(activityIds)}" aria-label="Marcar atualização como lida" title="Não lida"></button>` : ""}
        ${activity.clientId ? `<button class="small-button update-open-card" type="button" data-open-update-client="${escapeAttr(activity.clientId)}" data-client-source="${escapeAttr(activity.clientSource || "inss")}" data-activity-id="${escapeAttr(activity.id)}" data-activity-ids="${escapeAttr(activityIds)}">Abrir card</button>` : ""}
        ${activity.marketingItemId && !hasDetails ? `<button class="update-row-chevron is-button" type="button" data-open-update-marketing="${escapeAttr(activity.marketingItemId)}" data-activity-id="${escapeAttr(activity.id)}" data-activity-ids="${escapeAttr(activityIds)}" aria-label="Abrir conteúdo"><i data-lucide="chevron-right"></i></button>` : ""}
        ${
          hasDetails
            ? `<button class="update-row-chevron is-button" type="button" data-toggle-update-details="${escapeAttr(activity.id)}" data-activity-ids="${escapeAttr(activityIds)}" aria-expanded="${expanded}" aria-label="${expanded ? "Recolher detalhes" : "Ver detalhes"}"><i data-lucide="${expanded ? "chevron-up" : "chevron-down"}"></i></button>`
            : !activity.marketingItemId ? `<span class="update-row-chevron" aria-hidden="true"><i data-lucide="chevron-down"></i></span>` : ""
        }
      </div>
    </article>
  `;
}

function renderUpdateDetail(activity) {
  const lines = activityDetailLines(activity);
  if (!lines.length) return "";
  if (lines.length === 1 && !isChangeLine(lines[0])) {
    return `<p class="update-detail-line">${escapeHtml(formatActivityDetailLine(lines[0]))}</p>`;
  }
  return `
    <ul class="update-change-list">
      ${lines.map((line) => `<li>${formatChangeLineHtml(line)}</li>`).join("")}
    </ul>
  `;
}

function activityDetailLines(activity = {}) {
  const raw = String(activity.detail || "").trim();
  if (!raw) return [];
  const withLineBreaks = raw
    .replace(/\r\n/g, "\n")
    .replace(/\.\s+([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^:.\n]{1,90}:)/g, ".\n$1");
  return withLineBreaks
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatActivityDetailLine(line) {
  return line.replace(/\s+->\s+/g, " → ");
}

function isChangeLine(line) {
  return /:\s+.+\s+(?:->|→)\s+.+/u.test(line);
}

function formatChangeLineHtml(line) {
  const formatted = formatActivityDetailLine(line);
  const match = formatted.match(/^([^:]{1,90}):\s*(.+?)\s+→\s+(.+?)(\.)?$/u);
  if (!match) return escapeHtml(formatted);
  return `<span class="update-change-field">${escapeHtml(match[1])}</span><span class="update-change-before">${escapeHtml(match[2])}</span><i data-lucide="arrow-right"></i><span class="update-change-after">${escapeHtml(match[3])}</span>`;
}

function activityDisplayType(activity = {}) {
  const text = normalize([activity.title, activity.detail].join(" "));
  if (activity.type === "monthly" || text.includes("controle mensal") || text.includes("acompanhamento mensal")) return "monthly";
  return activity.type || "client";
}

function activityActorLabel(activity, displayType = activityDisplayType(activity)) {
  const actor = ownerName(activity.actorId);
  if (["task", "deadline", "meeting", "marketing"].includes(displayType)) {
    const title = normalize(activity.title);
    if (title.startsWith("criou")) return `Criada por ${actor}`;
    if (title.startsWith("atualizou") || title.startsWith("alterou")) return `Alterada por ${actor}`;
    if (title.startsWith("removeu")) return `Removida por ${actor}`;
  }
  return `Por ${actor}`;
}

function activityResponsibleLabel(activity, displayType = activityDisplayType(activity)) {
  if (!["task", "deadline", "meeting", "marketing"].includes(displayType)) return "";
  const ownerId = activity.ownerId || activityOwnerFromCurrentState(activity, displayType);
  return ownerId ? `Responsável: ${ownerName(ownerId)}` : "";
}

function activityOwnerFromCurrentState(activity, displayType) {
  if (activity.internalTaskId && displayType === "task") {
    return state.internalTasks.find((task) => task.id === activity.internalTaskId)?.ownerId || "";
  }
  if (activity.marketingItemId && displayType === "marketing") {
    return state.marketingItems.find((item) => item.id === activity.marketingItemId)?.ownerId || "";
  }
  return "";
}

function activityIsImportant(activity) {
  return Boolean(activityImportanceReason(activity));
}

function activityImportanceReason(activity = {}) {
  const displayType = activityDisplayType(activity);
  const title = normalize(activity.title || "");

  if (displayType === "sync" || activity.virtual) {
    return activity.importanceReason || "Erro de sincronização";
  }

  if (displayType === "task") {
    if (title.startsWith("removeu tarefa")) return "";
    const task = activityTaskRecord(activity);
    if (!task && (activity.internalTaskId || activity.taskId)) return "";
    const status = localizeLabel(task?.status || activity.taskStatus || "");
    if (status === "Concluída") return "";

    const dueDate = task?.dueDate || activity.dueDate || "";
    const today = localDateKey();
    if (dueDate && dueDate < today) return "Tarefa atrasada";
    if (dueDate === today) return "Vence hoje";
    if (normalizeTaskPriority(task?.priority || activity.taskPriority) === "Urgente") {
      return "Tarefa urgente";
    }
    if (
      isNewTaskActivity(activity)
      && activity.ownerId === currentUser?.id
      && activity.actorId !== currentUser?.id
    ) {
      return "Nova tarefa atribuída a você";
    }
    return "";
  }

  if (displayType === "deadline") {
    const deadline = activityDeadlineRecord(activity);
    if (!deadline && activity.deadlineId) return "";
    const dueDate = deadline?.date || activity.dueDate || "";
    const today = localDateKey();
    if (dueDate && dueDate < today) return "Prazo vencido";
    if (dueDate === today) return "Vence hoje";
    return "";
  }

  if (displayType === "marketing") {
    const item = activity.marketingItemId
      ? state.marketingItems.find((candidate) => candidate.id === activity.marketingItemId)
      : null;
    if (item?.kind === "idea" || item?.status === "Publicado") return "";
    const dueDate = item?.publishDate || activity.dueDate || "";
    const today = localDateKey();
    if (dueDate && dueDate < today) return "Publicação atrasada";
    if (dueDate === today) return "Publicação hoje";
    if (normalizeTaskPriority(item?.priority || activity.taskPriority) === "Urgente") return "Conteúdo urgente";
    return activity.importanceReason || "";
  }

  if (displayType === "finance" && currentUser?.role === "admin") {
    const bill = activity.companyBillId
      ? state.companyBills.find((item) => item.id === activity.companyBillId)
      : null;
    if (activity.companyBillId) {
      return bill && billEffectiveStatus(bill) === "Vencida" ? "Conta vencida" : "";
    }
    const text = normalize([activity.title, activity.detail].join(" "));
    if (text.includes("conta interna") && text.includes("vencid")) return "Conta vencida";
  }

  if (displayType === "status") {
    if (title.startsWith("removeu status")) return "";
    return activity.importanceReason || criticalStatusImportanceReason(activity.detail);
  }

  return activity.importanceReason || "";
}

function activityTaskRecord(activity = {}) {
  if (activity.internalTaskId) {
    return state.internalTasks.find((task) => task.id === activity.internalTaskId) || null;
  }
  if (!activity.clientId) return null;
  const linked = findLinkedClientRecord(activity.clientId, activity.clientSource || "inss");
  const tasks = linked?.record?.tasks || [];
  if (activity.taskId) return tasks.find((task) => task.id === activity.taskId) || null;
  const text = normalize([activity.title, activity.detail].join(" "));
  return tasks.find((task) => task.title && text.includes(normalize(task.title))) || null;
}

function activityDeadlineRecord(activity = {}) {
  if (!activity.clientId) return null;
  const linked = findLinkedClientRecord(activity.clientId, activity.clientSource || "inss");
  const deadlines = linked?.record?.deadlines || [];
  if (activity.deadlineId) {
    return deadlines.find((deadline) => deadline.id === activity.deadlineId) || null;
  }
  const text = normalize([activity.title, activity.detail].join(" "));
  return deadlines.find((deadline) => deadline.title && text.includes(normalize(deadline.title))) || null;
}

function criticalStatusImportanceReason(value = "") {
  const text = normalize(value);
  if (text.includes("honor") && text.includes("atras")) return "Honorários em atraso";
  if (text.includes("pagamento")) return "Pagamento pendente";
  if (text.includes("pendencia do cliente") || text.includes("aguardando cliente")) {
    return "Pendência do cliente";
  }
  return "";
}

function matchesActivityPeriod(activity, periodFilter) {
  if (!periodFilter) return true;
  const date = new Date(activity.createdAt);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (periodFilter === "today") return activityDayKey(date) === activityDayKey(today);
  if (periodFilter === "yesterday") {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return activityDayKey(date) === activityDayKey(yesterday);
  }
  if (periodFilter === "7days" || periodFilter === "week") {
    const start = new Date(today);
    start.setDate(start.getDate() - 6);
    return date >= start;
  }
  if (periodFilter === "30days") {
    const start = new Date(today);
    start.setDate(start.getDate() - 29);
    return date >= start;
  }
  return true;
}

function activityDayKey(dateValue) {
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Sem data";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function activityDayLabel(dayKey) {
  if (dayKey === "Sem data") return dayKey;
  const today = activityDayKey(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = activityDayKey(yesterday);
  if (dayKey === today) return `Hoje · ${formatDate(dayKey)}`;
  if (dayKey === yesterdayKey) return `Ontem · ${formatDate(dayKey)}`;
  return formatDate(dayKey);
}

function activityTimeLabel(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "--:--";
  return date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function regularizationFieldDefinitions(activeOnly = true) {
  state.regularizationFieldDefinitions = normalizeRegularizationFieldDefinitions(state.regularizationFieldDefinitions);
  return state.regularizationFieldDefinitions.filter((definition) => !activeOnly || definition.active);
}

function regularizationStatusDefinitions(activeOnly = true) {
  state.regularizationStatusDefinitions = normalizeRegularizationStatusDefinitions(state.regularizationStatusDefinitions);
  return state.regularizationStatusDefinitions.filter((definition) => !activeOnly || definition.active);
}

function getRegularizationStatuses(process = {}) {
  const selected = new Set(process.statusIds || []);
  return regularizationStatusDefinitions(false).filter((definition) => selected.has(definition.id));
}

function regularizationIsFinished(process = {}) {
  return getRegularizationStatuses(process).some((status) => normalize(status.name) === "finalizado");
}

function regularizationOpenTasks(process = {}) {
  return (process.tasks || []).filter((task) => localizeLabel(task.status || "Pendente") !== "Concluída");
}

function regularizationOpenDeadlines(process = {}) {
  return (process.deadlines || []).filter((deadline) => localizeLabel(deadline.status || "Pendente") !== "Concluído");
}

function regularizationNextAction(process = {}) {
  return process.customFields?.["reg-field-next-action"] || process.nextAction || "";
}

function renderRegularizationClients() {
  if (!el.regularizationList) return;
  renderRegularizationStatusFilter();
  renderRegularizationMetrics();
  const processes = filteredRegularizationClients();

  el.regularizationCompactModeButton.classList.toggle("active", activeRegularizationViewMode === "compact");
  el.regularizationDetailedModeButton.classList.toggle("active", activeRegularizationViewMode === "detailed");
  document.querySelectorAll("[data-regularization-quick-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.regularizationQuickFilter === activeRegularizationQuickFilter);
  });

  if (!processes.length) {
    el.regularizationList.className = "regularization-list";
    el.regularizationList.innerHTML = `<p class="empty-state">Nenhum cliente de regularização encontrado.</p>`;
  } else if (activeRegularizationViewMode === "detailed") {
    el.regularizationList.className = "regularization-grid";
    el.regularizationList.innerHTML = processes.map(renderRegularizationCard).join("");
  } else {
    el.regularizationList.className = "regularization-compact-list";
    el.regularizationList.innerHTML = `
      <div class="regularization-list-header" aria-hidden="true">
        <span>Cliente e imóvel</span>
        <span>UF</span>
        <span>Tipo de imóvel</span>
        <span>Status</span>
        <span>Tarefas</span>
        <span>Prazos</span>
        <span>Próxima ação</span>
        <span></span>
      </div>
      ${processes.map(renderRegularizationCompactRow).join("")}
    `;
  }

  el.regularizationList.querySelectorAll("[data-open-regularization]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationDialog(button.dataset.openRegularization));
  });
  refreshIcons();
}

function renderRegularizationStatusFilter() {
  const selected = el.regularizationStatusFilter.value;
  const options = regularizationStatusDefinitions().map((status) => (
    `<option value="${escapeAttr(status.id)}">${escapeHtml(status.name)}</option>`
  )).join("");
  el.regularizationStatusFilter.innerHTML = `<option value="">Todos os status</option>${options}`;
  el.regularizationStatusFilter.value = regularizationStatusDefinitions().some((status) => status.id === selected) ? selected : "";
}

function renderRegularizationMetrics() {
  const all = state.regularizationClients || [];
  const finished = all.filter(regularizationIsFinished);
  const open = all.filter((process) => !regularizationIsFinished(process));
  const openTasks = all.reduce((total, process) => total + regularizationOpenTasks(process).length, 0);
  const deadlines = all.reduce((total, process) => total + regularizationOpenDeadlines(process).length, 0);
  el.regularizationMetricsGrid.innerHTML = [
    ["Clientes ativos", open.length],
    ["Tarefas abertas", openTasks],
    ["Prazos registrados", deadlines],
    ["Clientes finalizados", finished.length],
  ].map(([label, value]) => `<article class="metric"><span>${escapeHtml(label)}</span><strong>${value}</strong></article>`).join("");
}

function filteredRegularizationClients() {
  const query = normalize(el.regularizationSearchInput.value);
  const statusFilter = el.regularizationStatusFilter.value;
  const sort = el.regularizationSort.value || "recent";
  const filtered = [...(state.regularizationClients || [])].filter((process) => {
    const statuses = getRegularizationStatuses(process);
    const hasTasks = regularizationOpenTasks(process).length > 0;
    const hasDeadlines = regularizationOpenDeadlines(process).length > 0;
    const finished = regularizationIsFinished(process);
    const quickMatch = (
      (activeRegularizationQuickFilter === "active" && !finished) ||
      (activeRegularizationQuickFilter === "finished" && finished) ||
      (activeRegularizationQuickFilter === "tasks" && hasTasks) ||
      (activeRegularizationQuickFilter === "deadlines" && hasDeadlines) ||
      (activeRegularizationQuickFilter === "no-status" && !statuses.length)
    );
    const haystack = normalize([
      process.clientName,
      process.cpf,
      process.propertyType,
      process.clientOrigin,
      process.state,
      ...statuses.map((status) => status.name),
      ...Object.values(process.customFields || {}),
    ].join(" "));
    return quickMatch && (!statusFilter || (process.statusIds || []).includes(statusFilter)) && (!query || haystack.includes(query));
  });

  return filtered.sort((a, b) => {
    if (sort === "name") return (a.clientName || "").localeCompare(b.clientName || "", "pt-BR");
    if (sort === "active") return Number(regularizationIsFinished(a)) - Number(regularizationIsFinished(b));
    if (sort === "finished") return Number(regularizationIsFinished(b)) - Number(regularizationIsFinished(a));
    return new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0);
  });
}

function renderRegularizationStatusChips(process, compact = false) {
  const statuses = getRegularizationStatuses(process);
  if (!statuses.length) return compact ? "" : `<span class="muted-inline">Sem status</span>`;
  return statuses.map((status) => `
    <span class="regularization-status-chip" style="--status-color:${escapeAttr(status.color)}">
      ${escapeHtml(status.name)}
    </span>
  `).join("");
}

function renderRegularizationCompactRow(process) {
  const tasks = regularizationOpenTasks(process);
  const deadlines = regularizationOpenDeadlines(process);
  const propertyTypes = process.propertyTypes?.length ? process.propertyTypes.join(" + ") : "Não informado";
  return `
    <article class="regularization-list-row ${regularizationIsFinished(process) ? "finished" : ""}">
      <div class="regularization-client-cell">
        <strong>${escapeHtml(process.clientName || "Cliente sem nome")}</strong>
        <small>${escapeHtml(process.cpf || process.clientOrigin || "Sem CPF/CNPJ")}</small>
        ${process.linkedInssClientId ? `<span class="service-link-badge"><i data-lucide="link-2"></i> Também no INSS</span>` : ""}
      </div>
      <span>${escapeHtml(process.state || "—")}</span>
      <span class="regularization-property-cell">${escapeHtml(propertyTypes)}</span>
      <div class="regularization-status-cell">${renderRegularizationStatusChips(process, true)}</div>
      <span class="compact-client-count ${tasks.length ? "attention" : ""}">
        <i data-lucide="list-checks"></i><strong>${tasks.length}</strong><small>${tasks.length ? ownerSummary(tasks.map((task) => task.ownerId)) : "Sem tarefa"}</small>
      </span>
      <span class="compact-client-count ${deadlines.length ? "attention" : ""}">
        <i data-lucide="calendar-clock"></i><strong>${deadlines.length}</strong><small>${deadlines.length ? nearestRegularizationDeadline(deadlines) : "Sem prazo"}</small>
      </span>
      <span class="regularization-next-action">${escapeHtml(regularizationNextAction(process) || "Sem próxima ação")}</span>
      <button class="small-button" type="button" data-open-regularization="${escapeAttr(process.id)}">Abrir</button>
    </article>
  `;
}

function nearestRegularizationDeadline(deadlines = []) {
  const dated = deadlines.filter((deadline) => deadline.date).sort((a, b) => a.date.localeCompare(b.date));
  return dated.length ? formatDate(dated[0].date) : "Sem data";
}

function renderRegularizationCard(process) {
  const tasks = regularizationOpenTasks(process);
  const deadlines = regularizationOpenDeadlines(process);
  const propertyTypes = process.propertyTypes?.length ? process.propertyTypes.join(" + ") : "Tipo de imóvel não informado";
  return `
    <article class="regularization-card ${regularizationIsFinished(process) ? "finished" : ""}">
      <header>
        <div>
          <h3>${escapeHtml(process.clientName || "Cliente sem nome")}</h3>
          <p>${escapeHtml([propertyTypes, process.state].filter(Boolean).join(" | "))}</p>
        </div>
        <div class="regularization-status-cell">${renderRegularizationStatusChips(process, true)}</div>
      </header>
      <div class="regularization-card-signals">
        <span class="${tasks.length ? "active" : ""}"><i data-lucide="list-checks"></i>${tasks.length ? `${tasks.length} tarefa(s): ${escapeHtml(ownerSummary(tasks.map((task) => task.ownerId)))}` : "Sem tarefas abertas"}</span>
        <span class="${deadlines.length ? "active" : ""}"><i data-lucide="calendar-clock"></i>${deadlines.length ? `${deadlines.length} prazo(s)` : "Sem prazos"}</span>
      </div>
      <div class="card-meta">
        <span><i data-lucide="tag"></i>${escapeHtml(process.clientOrigin || "Origem não informada")}</span>
        <span><i data-lucide="calendar-check"></i>${escapeHtml(process.contractClosedDate ? formatDate(process.contractClosedDate) : "Sem fechamento")}</span>
        <span><i data-lucide="circle-dollar-sign"></i>${escapeHtml(process.feeValue || "Honorários não informados")}</span>
      </div>
      <p>${escapeHtml(regularizationNextAction(process) || "Sem próxima ação registrada.")}</p>
      <footer class="regularization-actions">
        <small>Atualizado em ${formatDateTime(process.updatedAt || process.createdAt)}</small>
        <button class="small-button" type="button" data-open-regularization="${escapeAttr(process.id)}"><i data-lucide="external-link"></i> Abrir</button>
      </footer>
    </article>
  `;
}

function openRegularizationDialog(processId = null) {
  const process = state.regularizationClients.find((item) => item.id === processId);
  activeRegularization = cloneData(normalizeRegularizationClient(process || {}));
  el.regularizationDialogTitle.textContent = activeRegularization.clientName || "Novo cliente";
  fillRegularizationDialog();
  renderRegularizationDynamicFields();
  renderRegularizationStatuses();
  renderRegularizationChecklist();
  renderRegularizationTasks();
  renderRegularizationDeadlines();
  renderRegularizationHistory();
  renderRegularizationLinkState();
  switchRegularizationTab("regularizationClientTab");
  el.deleteRegularizationButton.hidden = !process;
  el.regularizationDialog.showModal();
  refreshIcons();
}

function switchRegularizationTab(tabId) {
  el.regularizationDialog.querySelectorAll(".regularization-tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
  el.regularizationDialog.querySelectorAll(".regularization-tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.regularizationTab === tabId);
  });
}

function fillRegularizationDialog() {
  el.regularizationDialog.querySelectorAll("[data-regularization-field]").forEach((input) => {
    const field = input.dataset.regularizationField;
    input.value = activeRegularization[field] || "";
  });
  el.regularizationDialog.querySelectorAll("[data-regularization-property-type]").forEach((input) => {
    input.checked = (activeRegularization.propertyTypes || []).includes(input.value);
  });
}

function renderRegularizationDynamicFields() {
  const definitions = regularizationFieldDefinitions();
  el.regularizationDynamicFields.innerHTML = definitions.length
    ? definitions.map((definition) => regularizationDynamicFieldHtml(definition)).join("")
    : `<p class="empty-state compact span-2">Nenhum campo adicional ativo.</p>`;
  el.regularizationDynamicFields.querySelectorAll("[data-regularization-custom-field]").forEach((input) => {
    if (input.dataset.customFieldType === "money") {
      input.addEventListener("input", () => {
        input.value = formatCurrencyValue(input.value);
      });
    }
  });
}

function regularizationDynamicFieldHtml(definition) {
  const value = activeRegularization.customFields?.[definition.id] ?? "";
  const common = `data-regularization-custom-field="${escapeAttr(definition.id)}" data-custom-field-type="${escapeAttr(definition.type)}"`;
  let control;
  if (definition.type === "textarea") {
    control = `<textarea rows="4" ${common}>${escapeHtml(value)}</textarea>`;
  } else if (definition.type === "select") {
    control = `<select ${common}><option value="">Selecione</option>${definition.options.map((option) => `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select>`;
  } else if (definition.type === "boolean") {
    control = `<select ${common}><option value="">Selecione</option><option value="Sim" ${value === "Sim" ? "selected" : ""}>Sim</option><option value="Não" ${value === "Não" ? "selected" : ""}>Não</option></select>`;
  } else {
    const type = definition.type === "date" ? "date" : definition.type === "number" ? "number" : "text";
    const money = definition.type === "money" ? `inputmode="numeric" placeholder="R$ 0,00"` : "";
    control = `<input type="${type}" value="${escapeAttr(definition.type === "money" ? formatCurrencyValue(value) : value)}" ${money} ${common} />`;
  }
  return `<label class="${definition.type === "textarea" ? "span-2" : ""}">${escapeHtml(definition.label)}${control}</label>`;
}

function collectRegularizationDialog() {
  el.regularizationDialog.querySelectorAll("[data-regularization-field]").forEach((input) => {
    const field = input.dataset.regularizationField;
    let value = input.value.trim();
    if (field === "feeValue") value = formatCurrencyValue(value);
    if (field === "cpf") value = formatDocumentNumber(value, activeRegularization.documentType || "cpf");
    activeRegularization[field] = value;
  });
  activeRegularization.propertyTypes = [...el.regularizationDialog.querySelectorAll("[data-regularization-property-type]:checked")]
    .map((input) => input.value);
  activeRegularization.propertyType = activeRegularization.propertyTypes.join(" + ");
  activeRegularization.customFields = activeRegularization.customFields || {};
  el.regularizationDynamicFields.querySelectorAll("[data-regularization-custom-field]").forEach((input) => {
    let value = input.value.trim();
    if (input.dataset.customFieldType === "money") value = formatCurrencyValue(value);
    activeRegularization.customFields[input.dataset.regularizationCustomField] = value;
  });
  activeRegularization.address = activeRegularization.customFields["reg-field-address"] || activeRegularization.address || "";
  activeRegularization.nextAction = activeRegularization.customFields["reg-field-next-action"] || "";
  activeRegularization.notes = activeRegularization.customFields["reg-field-notes"] || "";
  activeRegularization.cityState = activeRegularization.state || "";
}

async function saveActiveRegularization() {
  collectRegularizationDialog();
  if (!activeRegularization.clientName.trim()) {
    alert("Informe o nome do cliente.");
    switchRegularizationTab("regularizationClientTab");
    return false;
  }

  const processId = commitActiveRegularizationToState();
  saveState();
  try {
    await flushCloudState();
  } catch (error) {
    console.error(error);
    showSyncError(error);
    return false;
  }
  activeRegularization = cloneData(state.regularizationClients.find((process) => process.id === processId));
  el.regularizationDialog.close();
  renderAll();
  return true;
}

function commitActiveRegularizationToState() {
  const now = new Date().toISOString();
  const index = state.regularizationClients.findIndex((process) => process.id === activeRegularization.id);
  const previous = index >= 0 ? state.regularizationClients[index] : null;
  activeRegularization.updatedAt = now;

  if (previous) {
    const changes = summarizeRegularizationChanges(previous, activeRegularization);
    if (changes.length) {
      addHistoryEntry(activeRegularization, "Card atualizado", changes, "system");
      recordRegularizationActivities(previous, activeRegularization, changes);
    }
    state.regularizationClients[index] = cloneData(activeRegularization);
  } else {
    activeRegularization.createdAt = now;
    addHistoryEntry(activeRegularization, "Card criado", ["Novo cliente incluído no fluxo de regularização."], "system");
    state.regularizationClients.unshift(cloneData(activeRegularization));
    recordActivity("client", `Criou a regularização de ${activeRegularization.clientName}.`, "Novo card incluído no fluxo de regularização.", regularizationActivityContext(activeRegularization));
  }

  syncLinkedInssFromRegularization(activeRegularization);
  return activeRegularization.id;
}

async function deleteActiveRegularization() {
  if (!activeRegularization) return;
  if (activeRegularization.linkedInssClientId) {
    alert("Este processo está vinculado a um card de INSS. Remova o vínculo antes de excluir a regularização.");
    return;
  }
  const confirmed = confirm(`Excluir o processo de regularização de ${activeRegularization.clientName || "cliente"}?`);
  if (!confirmed) return;
  state.regularizationClients = state.regularizationClients.filter((process) => process.id !== activeRegularization.id);
  recordActivity("client", `Removeu a regularização de ${activeRegularization.clientName || "Cliente sem nome"}.`, "", regularizationActivityContext(activeRegularization));
  saveState();
  try {
    await flushCloudState();
  } catch (error) {
    showSyncError(error);
    return;
  }
  el.regularizationDialog.close();
  activeRegularization = null;
  renderAll();
}

function renderRegularizationStatuses() {
  const selectedStatuses = getRegularizationStatuses(activeRegularization);
  el.regularizationActiveStatuses.innerHTML = selectedStatuses.length
    ? selectedStatuses.map((status) => `
        <span class="chip regularization-active-status" style="background:${escapeAttr(status.color)}">
          ${escapeHtml(status.name)}
          <button type="button" data-remove-regularization-status="${escapeAttr(status.id)}" aria-label="Remover status">×</button>
        </span>
      `).join("")
    : `<p class="empty-state compact">Nenhum status selecionado.</p>`;

  const selected = new Set(activeRegularization.statusIds || []);
  const available = regularizationStatusDefinitions().filter((status) => !selected.has(status.id));
  el.regularizationStatusPicker.innerHTML = available.length
    ? available.map((status) => `
        <button class="status-option" type="button" data-add-regularization-status="${escapeAttr(status.id)}">
          <span style="background:${escapeAttr(status.color)}"></span>${escapeHtml(status.name)}
        </button>
      `).join("")
    : `<p class="empty-state compact">${regularizationStatusDefinitions().length ? "Todos os status já foram selecionados." : "A administradora ainda não criou status para este fluxo."}</p>`;

  el.regularizationActiveStatuses.querySelectorAll("[data-remove-regularization-status]").forEach((button) => {
    button.addEventListener("click", () => {
      activeRegularization.statusIds = (activeRegularization.statusIds || []).filter((statusId) => statusId !== button.dataset.removeRegularizationStatus);
      renderRegularizationStatuses();
    });
  });
  el.regularizationStatusPicker.querySelectorAll("[data-add-regularization-status]").forEach((button) => {
    button.addEventListener("click", () => {
      activeRegularization.statusIds = [...new Set([...(activeRegularization.statusIds || []), button.dataset.addRegularizationStatus])];
      renderRegularizationStatuses();
    });
  });
  refreshIcons();
}

function openRegularizationManager(type) {
  if (currentUser.role !== "admin") return;
  activeRegularizationManagerType = type;
  el.regularizationManagerTitle.textContent = type === "fields" ? "Campos da regularização" : "Status da regularização";
  el.addRegularizationManagerItem.innerHTML = type === "fields"
    ? `<i data-lucide="plus"></i> Adicionar campo`
    : `<i data-lucide="plus"></i> Adicionar status`;
  renderRegularizationManager();
  el.regularizationManagerDialog.showModal();
  refreshIcons();
}

function renderRegularizationManager() {
  if (activeRegularizationManagerType === "fields") {
    const definitions = regularizationFieldDefinitions(false);
    el.regularizationManagerBody.innerHTML = definitions.length
      ? definitions.map((definition, index) => regularizationManagerRow({
          id: definition.id,
          title: definition.label,
          meta: REGULARIZATION_FIELD_TYPES.find(([type]) => type === definition.type)?.[1] || "Texto",
          active: definition.active,
          index,
          total: definitions.length,
        })).join("")
      : `<p class="empty-state">Nenhum campo adicional cadastrado.</p>`;
  } else {
    const definitions = regularizationStatusDefinitions(false);
    el.regularizationManagerBody.innerHTML = definitions.length
      ? definitions.map((definition, index) => regularizationManagerRow({
          id: definition.id,
          title: definition.name,
          meta: definition.active ? "Disponível nos cards" : "Arquivado",
          active: definition.active,
          color: definition.color,
          index,
          total: definitions.length,
        })).join("")
      : `<p class="empty-state">Nenhum status criado. Use “Adicionar status” para começar.</p>`;
  }

  el.regularizationManagerBody.querySelectorAll("[data-edit-regularization-manager]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationManagerItemDialog(button.dataset.editRegularizationManager));
  });
  el.regularizationManagerBody.querySelectorAll("[data-toggle-regularization-manager]").forEach((button) => {
    button.addEventListener("click", () => toggleRegularizationManagerItem(button.dataset.toggleRegularizationManager));
  });
  el.regularizationManagerBody.querySelectorAll("[data-move-regularization-manager]").forEach((button) => {
    button.addEventListener("click", () => moveRegularizationManagerItem(
      button.dataset.moveRegularizationManager,
      Number(button.dataset.direction),
    ));
  });
  refreshIcons();
}

function regularizationManagerRow(item) {
  return `
    <article class="regularization-manager-row ${item.active ? "" : "archived"}">
      <span class="regularization-manager-swatch" ${item.color ? `style="background:${escapeAttr(item.color)}"` : ""}></span>
      <div>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.meta)}</small>
      </div>
      <div class="inline-actions">
        <button class="icon-button" type="button" data-move-regularization-manager="${escapeAttr(item.id)}" data-direction="-1" ${item.index === 0 ? "disabled" : ""} aria-label="Mover para cima"><i data-lucide="arrow-up"></i></button>
        <button class="icon-button" type="button" data-move-regularization-manager="${escapeAttr(item.id)}" data-direction="1" ${item.index === item.total - 1 ? "disabled" : ""} aria-label="Mover para baixo"><i data-lucide="arrow-down"></i></button>
        <button class="icon-button" type="button" data-edit-regularization-manager="${escapeAttr(item.id)}" aria-label="Editar"><i data-lucide="pencil"></i></button>
        <button class="small-button" type="button" data-toggle-regularization-manager="${escapeAttr(item.id)}">${item.active ? "Arquivar" : "Reativar"}</button>
      </div>
    </article>
  `;
}

function openRegularizationManagerItemDialog(itemId = "") {
  if (currentUser.role !== "admin") return;
  if (activeRegularizationManagerType === "fields") {
    const definition = regularizationFieldDefinitions(false).find((item) => item.id === itemId);
    openSimpleDialog(definition ? "Editar campo" : "Novo campo", [
      { label: "Nome do campo", name: "label", type: "text", value: definition?.label || "" },
      {
        label: "Tipo",
        name: "type",
        type: "select",
        value: definition?.type || "text",
        options: REGULARIZATION_FIELD_TYPES.map(([value, label]) => ({ value, label })),
      },
      {
        label: "Opções da lista",
        name: "options",
        type: "textarea",
        rows: 5,
        value: (definition?.options || []).join("\n"),
        placeholder: "Uma opção por linha. Usado apenas em Lista de opções.",
      },
    ], (values) => {
      const label = values.label.trim();
      if (!label) {
        alert("Informe o nome do campo.");
        return false;
      }
      const now = new Date().toISOString();
      if (definition) {
        definition.label = label;
        definition.type = values.type;
        definition.options = values.options.split("\n").map((option) => option.trim()).filter(Boolean);
        definition.updatedAt = now;
      } else {
        state.regularizationFieldDefinitions.push(normalizeRegularizationFieldDefinition({
          id: id(),
          label,
          type: values.type,
          options: values.options,
          order: (regularizationFieldDefinitions(false).length + 1) * 10,
          createdAt: now,
          updatedAt: now,
        }));
      }
      persistRegularizationConfiguration();
      renderRegularizationManager();
      renderRegularizationDynamicFields();
      return true;
    });
    return;
  }

  const definition = regularizationStatusDefinitions(false).find((item) => item.id === itemId);
  openSimpleDialog(definition ? "Editar status" : "Novo status", [
    { label: "Nome do status", name: "name", type: "text", value: definition?.name || "" },
    { label: "Cor", name: "color", type: "color", value: definition?.color || REGULARIZATION_STATUS_COLORS[regularizationStatusDefinitions(false).length % REGULARIZATION_STATUS_COLORS.length] },
  ], (values) => {
    const name = values.name.trim();
    if (!name) {
      alert("Informe o nome do status.");
      return false;
    }
    const duplicate = regularizationStatusDefinitions(false).some((status) => status.id !== definition?.id && normalize(status.name) === normalize(name));
    if (duplicate) {
      alert("Já existe um status com esse nome.");
      return false;
    }
    const now = new Date().toISOString();
    if (definition) {
      definition.name = name;
      definition.color = values.color;
      definition.updatedAt = now;
    } else {
      state.regularizationStatusDefinitions.push(normalizeRegularizationStatusDefinition({
        id: id(),
        name,
        color: values.color,
        order: (regularizationStatusDefinitions(false).length + 1) * 10,
        createdAt: now,
        updatedAt: now,
      }));
    }
    persistRegularizationConfiguration();
    renderRegularizationManager();
    renderRegularizationStatuses();
    return true;
  });
}

function toggleRegularizationManagerItem(itemId) {
  const collection = activeRegularizationManagerType === "fields"
    ? state.regularizationFieldDefinitions
    : state.regularizationStatusDefinitions;
  const item = collection.find((definition) => definition.id === itemId);
  if (!item) return;
  item.active = !item.active;
  item.updatedAt = new Date().toISOString();
  persistRegularizationConfiguration();
  renderRegularizationManager();
  if (activeRegularizationManagerType === "fields") renderRegularizationDynamicFields();
  else renderRegularizationStatuses();
}

function moveRegularizationManagerItem(itemId, direction) {
  const collection = activeRegularizationManagerType === "fields"
    ? regularizationFieldDefinitions(false)
    : regularizationStatusDefinitions(false);
  const index = collection.findIndex((item) => item.id === itemId);
  const targetIndex = index + direction;
  if (index < 0 || targetIndex < 0 || targetIndex >= collection.length) return;
  [collection[index].order, collection[targetIndex].order] = [collection[targetIndex].order, collection[index].order];
  collection[index].updatedAt = new Date().toISOString();
  collection[targetIndex].updatedAt = new Date().toISOString();
  persistRegularizationConfiguration();
  renderRegularizationManager();
  if (activeRegularizationManagerType === "fields") renderRegularizationDynamicFields();
  else renderRegularizationStatuses();
}

function persistRegularizationConfiguration() {
  state.regularizationFieldDefinitions = normalizeRegularizationFieldDefinitions(state.regularizationFieldDefinitions);
  state.regularizationStatusDefinitions = normalizeRegularizationStatusDefinitions(state.regularizationStatusDefinitions);
  saveState();
  renderRegularizationClients();
}

function renderRegularizationChecklist() {
  const steps = [...(activeRegularization.checklist || [])].sort((a, b) => a.order - b.order);
  el.regularizationChecklistList.innerHTML = steps.length
    ? steps.map((step, index) => {
        const visualState = regularizationChecklistVisualState(step);
        return `
          <article class="regularization-checklist-step state-${visualState}">
            <span class="regularization-checklist-marker">${index + 1}</span>
            <div class="regularization-checklist-content">
              <header>
                <div>
                  <strong>${escapeHtml(step.title || "Etapa sem título")}</strong>
                  <span class="regularization-checklist-state">${escapeHtml(step.state)}</span>
                </div>
                <div class="inline-actions">
                  ${step.state !== "Concluída" ? `<button class="icon-button" type="button" data-complete-regularization-step="${escapeAttr(step.id)}" aria-label="Marcar como concluída"><i data-lucide="check"></i></button>` : ""}
                  <button class="icon-button" type="button" data-edit-regularization-step="${escapeAttr(step.id)}" aria-label="Editar etapa"><i data-lucide="pencil"></i></button>
                  <button class="icon-button danger-icon" type="button" data-remove-regularization-step="${escapeAttr(step.id)}" aria-label="Remover etapa"><i data-lucide="trash-2"></i></button>
                </div>
              </header>
              <div class="regularization-checklist-meta">
                <span><i data-lucide="user-round"></i>${escapeHtml(step.ownerId ? ownerName(step.ownerId) : "Sem responsável")}</span>
                <span><i data-lucide="calendar"></i>${escapeHtml(step.dueDate ? formatDate(step.dueDate) : "Sem prazo")}</span>
              </div>
              ${step.notes ? `<p>${escapeHtml(step.notes)}</p>` : ""}
            </div>
          </article>
        `;
      }).join("")
    : `<p class="empty-state">Nenhuma etapa cadastrada. Adicione a primeira etapa do processo.</p>`;

  el.regularizationChecklistList.querySelectorAll("[data-edit-regularization-step]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationChecklistDialog(button.dataset.editRegularizationStep));
  });
  el.regularizationChecklistList.querySelectorAll("[data-complete-regularization-step]").forEach((button) => {
    button.addEventListener("click", () => completeRegularizationChecklistStep(button.dataset.completeRegularizationStep));
  });
  el.regularizationChecklistList.querySelectorAll("[data-remove-regularization-step]").forEach((button) => {
    button.addEventListener("click", () => removeRegularizationChecklistStep(button.dataset.removeRegularizationStep));
  });
  refreshIcons();
}

function regularizationChecklistVisualState(step) {
  if (step.state === "Concluída" || step.state === "Não se aplica") return "done";
  if (step.dueDate && step.dueDate < localDateKey()) return "overdue";
  if (step.state === "Em andamento" || step.state === "Aguardando cliente") return "current";
  return "future";
}

function openRegularizationChecklistDialog(stepId = "") {
  const step = (activeRegularization.checklist || []).find((item) => item.id === stepId);
  openSimpleDialog(step ? "Editar etapa" : "Nova etapa", [
    { label: "Etapa", name: "title", type: "text", value: step?.title || "" },
    {
      label: "Responsável",
      name: "ownerId",
      type: "select",
      value: step?.ownerId || currentUser.id,
      options: activeTeamUsers().map((user) => ({ value: user.id, label: user.name })),
    },
    { label: "Prazo", name: "dueDate", type: "date", value: step?.dueDate || "" },
    {
      label: "Situação",
      name: "state",
      type: "select",
      value: step?.state || "Não iniciada",
      options: REGULARIZATION_CHECKLIST_STATES.map((value) => ({ value, label: value })),
    },
    { label: "Observações", name: "notes", type: "textarea", rows: 4, value: step?.notes || "" },
  ], (values) => {
    if (!values.title) {
      alert("Informe o nome da etapa.");
      return false;
    }
    const now = new Date().toISOString();
    if (step) {
      const previousState = step.state;
      Object.assign(step, {
        title: values.title,
        ownerId: values.ownerId,
        dueDate: values.dueDate,
        state: values.state,
        notes: values.notes,
        updatedAt: now,
      });
      addHistoryEntry(activeRegularization, "Etapa do check-list atualizada", [
        `${step.title}: ${previousState || "Não iniciada"} → ${step.state}.`,
      ]);
    } else {
      const newStep = normalizeRegularizationChecklistStep({
        id: id(),
        title: values.title,
        ownerId: values.ownerId,
        dueDate: values.dueDate,
        state: values.state,
        notes: values.notes,
        order: ((activeRegularization.checklist || []).length + 1) * 10,
        createdBy: currentUser.id,
        createdAt: now,
        updatedAt: now,
      });
      activeRegularization.checklist = [...(activeRegularization.checklist || []), newStep];
      addHistoryEntry(activeRegularization, "Etapa adicionada ao check-list", [
        `${newStep.title} | ${newStep.state}.`,
      ]);
    }
    renderRegularizationChecklist();
    renderRegularizationHistory();
    return true;
  });
}

function completeRegularizationChecklistStep(stepId) {
  const step = activeRegularization.checklist?.find((item) => item.id === stepId);
  if (!step) return;
  const previousState = step.state;
  step.state = "Concluída";
  step.updatedAt = new Date().toISOString();
  addHistoryEntry(activeRegularization, "Etapa concluída", [
    `${step.title}: ${previousState || "Não iniciada"} → Concluída.`,
  ]);
  renderRegularizationChecklist();
  renderRegularizationHistory();
}

function removeRegularizationChecklistStep(stepId) {
  const step = activeRegularization.checklist?.find((item) => item.id === stepId);
  if (!step || !confirm(`Remover a etapa “${step.title || "sem título"}”?`)) return;
  activeRegularization.checklist = activeRegularization.checklist.filter((item) => item.id !== stepId);
  addHistoryEntry(activeRegularization, "Etapa removida do check-list", [step.title || "Etapa sem título."]);
  renderRegularizationChecklist();
  renderRegularizationHistory();
}

function renderRegularizationTasks() {
  const tasks = activeRegularization.tasks || [];
  el.regularizationTasksList.innerHTML = tasks.length
    ? tasks.map((task) => {
        const done = localizeLabel(task.status || "Pendente") === "Concluída";
        return `
          <article class="task-message regularization-task-message ${done ? "done" : ""}">
            <div class="task-message-body">
              <p class="task-message-title">${escapeHtml(task.title || "Tarefa sem título")}</p>
              ${task.description ? `<p class="task-message-description">${escapeHtml(task.description)}</p>` : ""}
              ${task.followUpNotes ? `<p class="task-message-description">${escapeHtml(task.followUpNotes)}</p>` : ""}
              <div class="task-message-meta">
                <span>Responsável: ${escapeHtml(ownerName(task.ownerId))}</span>
                <span>${task.dueDate ? formatDate(task.dueDate) : "Sem prazo"}</span>
                <span>${escapeHtml(normalizeTaskPriority(task.priority))}</span>
                <span>${escapeHtml(localizeLabel(task.status || "Pendente"))}</span>
              </div>
            </div>
            <div class="task-message-actions">
              <button class="icon-button" type="button" data-edit-regularization-task="${escapeAttr(task.id)}" aria-label="Editar tarefa"><i data-lucide="pencil"></i></button>
              <button class="icon-button danger-icon" type="button" data-remove-regularization-task="${escapeAttr(task.id)}" aria-label="Remover tarefa"><i data-lucide="trash-2"></i></button>
            </div>
          </article>
        `;
      }).join("")
    : `<p class="empty-state compact">Nenhuma tarefa cadastrada.</p>`;
  el.regularizationTasksList.querySelectorAll("[data-edit-regularization-task]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationTaskDialog(button.dataset.editRegularizationTask));
  });
  el.regularizationTasksList.querySelectorAll("[data-remove-regularization-task]").forEach((button) => {
    button.addEventListener("click", () => removeRegularizationTask(button.dataset.removeRegularizationTask));
  });
  refreshIcons();
}

function openRegularizationTaskDialog(taskId = "") {
  const task = (activeRegularization.tasks || []).find((item) => item.id === taskId);
  openSimpleDialog(task ? "Editar tarefa" : "Nova tarefa", [
    { label: "Tarefa", name: "title", type: "text", value: task?.title || "" },
    { label: "Descrição", name: "description", type: "textarea", rows: 4, value: task?.description || "" },
    { label: "Anotações de acompanhamento", name: "followUpNotes", type: "textarea", rows: 3, value: task?.followUpNotes || "" },
    {
      label: "Responsável",
      name: "ownerId",
      type: "select",
      value: task?.ownerId || currentUser.id,
      options: activeTeamUsers().map((user) => ({ value: user.id, label: user.name })),
    },
    { label: "Prazo", name: "dueDate", type: "date", required: true, value: task?.dueDate || localDateKey() },
    {
      label: "Prioridade",
      name: "priority",
      type: "select",
      value: normalizeTaskPriority(task?.priority),
      options: taskPriorityValues().map((value) => ({ value, label: value })),
    },
    {
      label: "Status",
      name: "status",
      type: "select",
      value: task?.status || "Pendente",
      options: taskStatusValues().map((value) => ({ value, label: value })),
    },
  ], (values) => {
    if (!values.title) {
      alert("Informe o nome da tarefa.");
      return false;
    }
    const now = new Date().toISOString();
    if (task) {
      Object.assign(task, {
        title: values.title,
        description: values.description,
        followUpNotes: values.followUpNotes,
        ownerId: values.ownerId,
        dueDate: values.dueDate,
        priority: normalizeTaskPriority(values.priority),
        status: values.status,
        updatedAt: now,
      });
      addHistoryEntry(activeRegularization, "Tarefa atualizada", [`${task.title} | ${task.status}.`]);
    } else {
      const newTask = normalizeClientTask({
        id: id(),
        title: values.title,
        description: values.description,
        followUpNotes: values.followUpNotes,
        ownerId: values.ownerId,
        dueDate: values.dueDate,
        priority: normalizeTaskPriority(values.priority),
        status: values.status,
        createdBy: currentUser.id,
        createdAt: now,
        updatedAt: now,
      }, activeRegularization, currentUser.id);
      activeRegularization.tasks = [...(activeRegularization.tasks || []), newTask];
      addHistoryEntry(activeRegularization, "Tarefa criada", [
        `${newTask.title} | Responsável: ${ownerName(newTask.ownerId)}.`,
      ]);
    }
    renderRegularizationTasks();
    renderRegularizationHistory();
    return true;
  }, { className: "task-form-dialog" });
}

function removeRegularizationTask(taskId) {
  const task = activeRegularization.tasks?.find((item) => item.id === taskId);
  if (!task || !confirm(`Remover a tarefa “${task.title || "sem título"}”?`)) return;
  activeRegularization.tasks = activeRegularization.tasks.filter((item) => item.id !== taskId);
  addHistoryEntry(activeRegularization, "Tarefa removida", [task.title || "Tarefa sem título."]);
  renderRegularizationTasks();
  renderRegularizationHistory();
}

function renderRegularizationDeadlines() {
  const deadlines = activeRegularization.deadlines || [];
  el.regularizationDeadlinesList.innerHTML = deadlines.length
    ? deadlines.map((deadline) => `
        <article class="task-message deadline-message">
          <div class="task-message-body">
            <p class="task-message-title">${escapeHtml(deadline.title || "Prazo sem título")}</p>
            ${deadline.notes ? `<p class="task-message-description">${escapeHtml(deadline.notes)}</p>` : ""}
            <div class="task-message-meta">
              <span>${escapeHtml(deadline.type || "Interno")}</span>
              <span>Responsável: ${escapeHtml(ownerName(deadline.ownerId))}</span>
              <span>${deadline.date ? formatDate(deadline.date) : "Sem data"}</span>
              <span>${escapeHtml(deadline.status || "Pendente")}</span>
            </div>
          </div>
          <div class="task-message-actions">
            <button class="icon-button" type="button" data-edit-regularization-deadline="${escapeAttr(deadline.id)}" aria-label="Editar prazo"><i data-lucide="pencil"></i></button>
            <button class="icon-button danger-icon" type="button" data-remove-regularization-deadline="${escapeAttr(deadline.id)}" aria-label="Remover prazo"><i data-lucide="trash-2"></i></button>
          </div>
        </article>
      `).join("")
    : `<p class="empty-state compact">Nenhum prazo cadastrado.</p>`;
  el.regularizationDeadlinesList.querySelectorAll("[data-edit-regularization-deadline]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationDeadlineDialog(button.dataset.editRegularizationDeadline));
  });
  el.regularizationDeadlinesList.querySelectorAll("[data-remove-regularization-deadline]").forEach((button) => {
    button.addEventListener("click", () => removeRegularizationDeadline(button.dataset.removeRegularizationDeadline));
  });
  refreshIcons();
}

function openRegularizationDeadlineDialog(deadlineId = "") {
  const deadline = (activeRegularization.deadlines || []).find((item) => item.id === deadlineId);
  openSimpleDialog(deadline ? "Editar prazo" : "Novo prazo", [
    { label: "Prazo", name: "title", type: "text", value: deadline?.title || "" },
    {
      label: "Tipo",
      name: "type",
      type: "select",
      value: deadline?.type || "Interno",
      options: ["Interno", "Cliente", "Órgão público", "Legal"].map((value) => ({ value, label: value })),
    },
    {
      label: "Responsável",
      name: "ownerId",
      type: "select",
      value: deadline?.ownerId || currentUser.id,
      options: activeTeamUsers().map((user) => ({ value: user.id, label: user.name })),
    },
    { label: "Data", name: "date", type: "date", value: deadline?.date || "" },
    {
      label: "Status",
      name: "status",
      type: "select",
      value: deadline?.status || "Pendente",
      options: ["Pendente", "Em andamento", "Concluído"].map((value) => ({ value, label: value })),
    },
    { label: "Observações", name: "notes", type: "textarea", rows: 4, value: deadline?.notes || "" },
  ], (values) => {
    if (!values.title) {
      alert("Informe o nome do prazo.");
      return false;
    }
    const now = new Date().toISOString();
    if (deadline) {
      Object.assign(deadline, { ...values, updatedAt: now });
      addHistoryEntry(activeRegularization, "Prazo atualizado", [`${deadline.title} | ${deadline.date ? formatDate(deadline.date) : "Sem data"}.`]);
    } else {
      const newDeadline = normalizeRegularizationDeadline({
        id: id(),
        ...values,
        createdBy: currentUser.id,
        createdAt: now,
        updatedAt: now,
      });
      activeRegularization.deadlines = [...(activeRegularization.deadlines || []), newDeadline];
      addHistoryEntry(activeRegularization, "Prazo criado", [
        `${newDeadline.title} | ${newDeadline.date ? formatDate(newDeadline.date) : "Sem data"}.`,
      ]);
    }
    renderRegularizationDeadlines();
    renderRegularizationHistory();
    return true;
  });
}

function removeRegularizationDeadline(deadlineId) {
  const deadline = activeRegularization.deadlines?.find((item) => item.id === deadlineId);
  if (!deadline || !confirm(`Remover o prazo “${deadline.title || "sem título"}”?`)) return;
  activeRegularization.deadlines = activeRegularization.deadlines.filter((item) => item.id !== deadlineId);
  addHistoryEntry(activeRegularization, "Prazo removido", [deadline.title || "Prazo sem título."]);
  renderRegularizationDeadlines();
  renderRegularizationHistory();
}

function renderRegularizationHistory() {
  const history = activeRegularization.history || [];
  el.regularizationHistoryAdminControls.hidden = currentUser.role !== "admin";
  el.regularizationHistoryList.innerHTML = history.length
    ? history.map((entry) => `
        <article class="timeline-entry">
          <span class="timeline-dot"></span>
          <div class="timeline-entry-content">
            <header>
              <div>
                <strong>${escapeHtml(entry.title || "Atualização")}</strong>
                <small>${escapeHtml(ownerName(entry.userId))} | ${escapeHtml(formatDateTime(entry.createdAt))}</small>
              </div>
              ${currentUser.role === "admin" ? `
                <span class="inline-actions">
                  <button class="icon-button" type="button" data-edit-regularization-history="${escapeAttr(entry.id)}" aria-label="Editar histórico"><i data-lucide="pencil"></i></button>
                  <button class="icon-button danger-icon" type="button" data-remove-regularization-history="${escapeAttr(entry.id)}" aria-label="Remover histórico"><i data-lucide="trash-2"></i></button>
                </span>
              ` : ""}
            </header>
            <div class="timeline-details">${(entry.details || []).map((detail) => `<p>${escapeHtml(detail)}</p>`).join("")}</div>
          </div>
        </article>
      `).join("")
    : `<p class="empty-state">Nenhuma atualização registrada.</p>`;

  el.regularizationHistoryList.querySelectorAll("[data-edit-regularization-history]").forEach((button) => {
    button.addEventListener("click", () => openRegularizationHistoryEditDialog(button.dataset.editRegularizationHistory));
  });
  el.regularizationHistoryList.querySelectorAll("[data-remove-regularization-history]").forEach((button) => {
    button.addEventListener("click", () => removeRegularizationHistoryEntry(button.dataset.removeRegularizationHistory));
  });
  refreshIcons();
}

function addRegularizationManualHistory() {
  if (currentUser.role !== "admin") return;
  const text = el.regularizationHistoryText.value.trim();
  if (!text) return;
  addHistoryEntry(activeRegularization, "Registro manual", text.split("\n").map((line) => line.trim()).filter(Boolean), "manual");
  el.regularizationHistoryText.value = "";
  renderRegularizationHistory();
}

function openRegularizationHistoryEditDialog(historyId) {
  if (currentUser.role !== "admin") return;
  const entry = activeRegularization.history?.find((item) => item.id === historyId);
  if (!entry) return;
  openSimpleDialog("Editar histórico", [
    { label: "Informação", name: "details", type: "textarea", rows: 7, value: (entry.details || []).join("\n") },
  ], (values) => {
    const details = values.details.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!details.length) {
      alert("Informe pelo menos uma linha.");
      return false;
    }
    entry.details = details;
    entry.updatedAt = new Date().toISOString();
    renderRegularizationHistory();
    return true;
  });
}

function removeRegularizationHistoryEntry(historyId) {
  if (currentUser.role !== "admin") return;
  const entry = activeRegularization.history?.find((item) => item.id === historyId);
  if (!entry || !confirm("Remover este registro do histórico?")) return;
  activeRegularization.history = activeRegularization.history.filter((item) => item.id !== historyId);
  renderRegularizationHistory();
}

function regularizationActivityContext(process = activeRegularization) {
  return {
    clientId: process?.id || "",
    clientSource: "regularization",
    clientName: process?.clientName || "Cliente sem nome",
  };
}

function summarizeRegularizationChanges(previous, next) {
  const changes = [];
  const fields = {
    clientName: "Cliente",
    documentType: "Tipo de documento",
    cpf: "CPF/CNPJ",
    state: "Estado",
    propertyType: "Tipo de imóvel",
    clientOrigin: "Origem",
    contractClosedDate: "Data do fechamento (pagamento)",
    feeValue: "Honorários",
    paymentMethod: "Forma de pagamento",
    installments: "Parcelas",
    financeStatus: "Status financeiro",
    financeNotes: "Observações financeiras",
  };
  Object.entries(fields).forEach(([field, label]) => {
    const before = historyFieldValue(previous[field], field);
    const after = historyFieldValue(next[field], field);
    if (before !== after) changes.push(`${label}: ${before} → ${after}.`);
  });
  regularizationFieldDefinitions(false).forEach((definition) => {
    const before = String(previous.customFields?.[definition.id] || "").trim() || "vazio";
    const after = String(next.customFields?.[definition.id] || "").trim() || "vazio";
    if (before !== after) changes.push(`${definition.label}: ${truncateHistoryValue(before)} → ${truncateHistoryValue(after)}.`);
  });
  const previousStatuses = getRegularizationStatuses(previous).map((status) => status.name).join(", ") || "sem status";
  const nextStatuses = getRegularizationStatuses(next).map((status) => status.name).join(", ") || "sem status";
  if (previousStatuses !== nextStatuses) changes.push(`Status: ${previousStatuses} → ${nextStatuses}.`);
  collectionChangeSummary(changes, "Check-list", previous.checklist, next.checklist, (item) => item.title || "etapa sem título");
  collectionChangeSummary(changes, "Tarefas", previous.tasks, next.tasks, (item) => item.title || "tarefa sem título");
  collectionChangeSummary(changes, "Prazos", previous.deadlines, next.deadlines, (item) => item.title || "prazo sem título");
  return changes.slice(0, 16);
}

function recordRegularizationActivities(previous, next, changes) {
  const context = regularizationActivityContext(next);
  const addedTasks = addedCollectionItems(previous.tasks, next.tasks);
  const changedTasks = changedCollectionItems(previous.tasks, next.tasks);
  const addedDeadlines = addedCollectionItems(previous.deadlines, next.deadlines);
  const changedDeadlines = changedCollectionItems(previous.deadlines, next.deadlines);
  const changedChecklist = [
    ...addedCollectionItems(previous.checklist, next.checklist),
    ...changedCollectionItems(previous.checklist, next.checklist),
  ];
  addedTasks.forEach((task) => recordActivity("task", `Criou tarefa em ${context.clientName}.`, task.title || "Tarefa sem título", taskActivityOptions(task, context)));
  changedTasks.forEach((task) => recordActivity("task", `Atualizou tarefa em ${context.clientName}.`, task.title || "Tarefa sem título", taskActivityOptions(task, context)));
  addedDeadlines.forEach((deadline) => recordActivity("deadline", `Criou prazo em ${context.clientName}.`, deadline.title || "Prazo sem título", deadlineActivityOptions(deadline, context)));
  changedDeadlines.forEach((deadline) => recordActivity("deadline", `Atualizou prazo em ${context.clientName}.`, deadline.title || "Prazo sem título", deadlineActivityOptions(deadline, context)));
  changedChecklist.forEach((step) => recordActivity("client", `Atualizou check-list em ${context.clientName}.`, `${step.title || "Etapa"} | ${step.state}.`, context));
  if (!addedTasks.length && !changedTasks.length && !addedDeadlines.length && !changedDeadlines.length && !changedChecklist.length && changes.length) {
    const financial = changes.some((change) => /Honorários|pagamento|financeiro/i.test(change));
    recordActivity(financial ? "finance" : "client", `Atualizou regularização: ${context.clientName}.`, changes.slice(0, 6).join("\n"), context);
  }
}

function renderRegularizationLinkState() {
  const linkedClient = state.clients.find((client) => client.id === activeRegularization.linkedInssClientId);
  if (linkedClient) {
    el.linkRegularizationToInssButton.innerHTML = `<i data-lucide="external-link"></i> Abrir card de INSS`;
    el.regularizationFinanceMessages.innerHTML = `<i data-lucide="link-2"></i><span>Este contrato também está no fluxo de INSS e é contabilizado apenas uma vez em Dados e Metas.</span>`;
  } else {
    el.linkRegularizationToInssButton.innerHTML = `<i data-lucide="arrow-right-left"></i> Adicionar ao fluxo de INSS`;
    el.regularizationFinanceMessages.innerHTML = "";
  }
  refreshIcons();
}

async function linkActiveRegularizationToInss() {
  collectRegularizationDialog();
  if (!activeRegularization.clientName.trim()) {
    alert("Informe o nome do cliente antes de adicionar ao fluxo de INSS.");
    return;
  }

  const alreadyLinked = state.clients.find((client) => (
    client.id === activeRegularization.linkedInssClientId ||
    client.linkedRegularizationId === activeRegularization.id ||
    (client.contractId && client.contractId === activeRegularization.contractId)
  ));
  if (alreadyLinked) {
    el.regularizationDialog.close();
    openClientById(alreadyLinked.id);
    return;
  }

  const documentDigits = onlyDigits(activeRegularization.cpf);
  const possibleDuplicate = state.clients.find((client) => {
    const sameDocument = documentDigits.length >= 11 && onlyDigits(client.cpf) === documentDigits;
    const sameContract = normalize(client.clientName) === normalize(activeRegularization.clientName)
      && client.contractClosedDate
      && client.contractClosedDate === activeRegularization.contractClosedDate;
    return sameDocument || sameContract;
  });
  if (possibleDuplicate) {
    const shouldLink = confirm(`Já existe um card de INSS para ${possibleDuplicate.clientName || "este cliente"}. Vincular a regularização a esse card para evitar duplicidade?`);
    if (!shouldLink) return;
  }

  const processId = commitActiveRegularizationToState();
  const process = state.regularizationClients.find((item) => item.id === processId);
  let inssClient = possibleDuplicate;
  if (!inssClient) {
    inssClient = createEmptyClient();
    Object.assign(inssClient, {
      clientName: process.clientName,
      documentType: process.documentType,
      cpf: process.cpf,
      state: process.state,
      destination: process.propertyTypes.join(" + "),
      clientOrigin: process.clientOrigin,
      contractClosedDate: process.contractClosedDate,
      feeValue: process.feeValue,
      canonicalClientId: process.canonicalClientId,
      contractId: process.contractId,
      linkedRegularizationId: process.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    addHistoryEntry(inssClient, "Card criado a partir da regularização", [
      `Vinculado ao processo de regularização de ${process.clientName}.`,
      "Os demais campos do INSS permanecem disponíveis para preenchimento.",
    ]);
    state.clients.unshift(inssClient);
  }

  process.linkedInssClientId = inssClient.id;
  process.canonicalClientId = inssClient.canonicalClientId || process.canonicalClientId;
  process.contractId = inssClient.contractId || process.contractId;
  inssClient.linkedRegularizationId = process.id;
  inssClient.canonicalClientId = process.canonicalClientId;
  inssClient.contractId = process.contractId;
  process.updatedAt = new Date().toISOString();
  syncLinkedInssFromRegularization(process);
  addHistoryEntry(process, "Adicionado ao fluxo de INSS", [`Vinculado ao card de INSS de ${inssClient.clientName}.`]);
  activeRegularization = cloneData(process);
  recordActivity("client", `Adicionou ${process.clientName} ao fluxo de INSS.`, "Regularização e INSS vinculados no mesmo contrato.", regularizationActivityContext(process));
  saveState();
  try {
    await flushCloudState();
  } catch (error) {
    showSyncError(error);
    return;
  }
  renderRegularizationLinkState();
  renderAll();
}

function syncLinkedInssFromRegularization(process) {
  const client = state.clients.find((item) => item.id === process.linkedInssClientId || item.linkedRegularizationId === process.id);
  if (!client) return;
  const before = cloneData(client);
  Object.assign(client, {
    clientName: process.clientName,
    documentType: process.documentType,
    cpf: process.cpf,
    state: process.state,
    destination: (process.propertyTypes || []).join(" + "),
    clientOrigin: process.clientOrigin,
    contractClosedDate: process.contractClosedDate,
    feeValue: process.feeValue,
    canonicalClientId: process.canonicalClientId,
    contractId: process.contractId,
    linkedRegularizationId: process.id,
    updatedAt: new Date().toISOString(),
  });
  const changes = summarizeLinkedCommercialChanges(before, client);
  if (changes.length) addHistoryEntry(client, "Dados compartilhados atualizados", changes);
}

function syncLinkedRegularizationFromInss(client) {
  const process = state.regularizationClients.find((item) => (
    item.id === client.linkedRegularizationId ||
    (client.contractId && item.contractId === client.contractId)
  ));
  if (!process) return;
  const before = cloneData(process);
  Object.assign(process, {
    clientName: client.clientName,
    documentType: documentTypeForClient(client),
    cpf: client.cpf || "",
    state: client.state || "",
    cityState: client.state || "",
    propertyTypes: destinationList(client.destination),
    propertyType: destinationList(client.destination).join(" + "),
    clientOrigin: client.clientOrigin || "",
    contractClosedDate: client.contractClosedDate || "",
    feeValue: client.feeValue || "",
    canonicalClientId: client.canonicalClientId || process.canonicalClientId,
    contractId: client.contractId || process.contractId,
    linkedInssClientId: client.id,
    updatedAt: new Date().toISOString(),
  });
  const changes = summarizeLinkedCommercialChanges(before, {
    ...process,
    destination: process.propertyType,
  });
  if (changes.length) addHistoryEntry(process, "Dados compartilhados atualizados pelo INSS", changes);
}

function summarizeLinkedCommercialChanges(previous, next) {
  const labels = {
    clientName: "Cliente",
    documentType: "Tipo de documento",
    cpf: "CPF/CNPJ",
    state: "Estado",
    destination: "Destinação/Tipo de imóvel",
    clientOrigin: "Origem",
    contractClosedDate: "Data do fechamento (pagamento)",
    feeValue: "Honorários",
  };
  return Object.entries(labels).flatMap(([field, label]) => {
    const previousValue = field === "destination" ? previous.destination || previous.propertyType : previous[field];
    const nextValue = field === "destination" ? next.destination || next.propertyType : next[field];
    const before = historyFieldValue(previousValue, field);
    const after = historyFieldValue(nextValue, field);
    return before === after ? [] : [`${label}: ${before} → ${after}.`];
  });
}

function openClientTasks(client = {}) {
  return (client.tasks || []).filter((task) => localizeLabel(task.status) !== "Concluída");
}

function isPastDate(dateValue) {
  return Boolean(dateValue) && dateValue < localDateKey();
}

function isTodayDate(dateValue) {
  return Boolean(dateValue) && dateValue === localDateKey();
}

function isUpcomingDate(dateValue, days = 7) {
  if (!dateValue) return false;
  const today = localDateKey();
  const limit = localDateKey(addDays(new Date(), days));
  return dateValue > today && dateValue <= limit;
}

function clientDeadlineSummary(client = {}) {
  const all = clientOpenDeadlines(client);
  return {
    all,
    overdue: all.filter((deadline) => isPastDate(deadline.date)),
    today: all.filter((deadline) => isTodayDate(deadline.date)),
    upcoming: all.filter((deadline) => isUpcomingDate(deadline.date)),
  };
}

function currentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function currentMonthRow(client = {}) {
  const key = currentMonthKey();
  return (client.monthly || []).find((row) => row.month === key) || null;
}

function monthlyStatusProgress(row = null) {
  const fields = ["receiptSent", "receiptSigned", "remunerationSent", "guideIssued", "guideSent", "guidePaid"];
  if (!row) return { done: false, doneCount: 0, total: fields.length, missing: fields };
  const missing = fields.filter((field) => !row[field]);
  return { done: missing.length === 0, doneCount: fields.length - missing.length, total: fields.length, missing };
}

function clientHasCurrentMonthInPeriod(client = {}) {
  const month = currentMonthKey();
  const start = client.startDate ? client.startDate.slice(0, 7) : "";
  const end = client.endDate ? client.endDate.slice(0, 7) : "";
  if (start && end) return month >= start && month <= end;
  return Boolean((client.monthly || []).length && !isClientFinished(client));
}

function isCurrentMonthPending(client = {}) {
  if (isClientFinished(client)) return false;
  const row = currentMonthRow(client);
  if (row) return !monthlyStatusProgress(row).done;
  return clientHasCurrentMonthInPeriod(client);
}

function currentMonthStatusLabel(client = {}) {
  const row = currentMonthRow(client);
  if (!row) return clientHasCurrentMonthInPeriod(client) ? "Mês atual sem controle" : "Mensal sem alerta";
  const progress = monthlyStatusProgress(row);
  return progress.done ? "Mês atual em dia" : `Mês atual ${progress.doneCount}/${progress.total}`;
}

function clientHasStatusName(client = {}, patterns = []) {
  const names = getClientStatuses(client).map((status) => normalize(status.name));
  return patterns.some((pattern) => names.some((name) => name.includes(normalize(pattern))));
}

function guideAwaitingPayment(client = {}) {
  const row = currentMonthRow(client);
  return clientHasStatusName(client, ["Aguardando pagamento da guia"]) || Boolean(row && (row.guideIssued || row.guideSent) && !row.guidePaid);
}

function clientDataGaps(client = {}) {
  const gaps = [];
  if (!client.internalOwner) gaps.push("responsável");
  if (!client.state) gaps.push("estado");
  if (!client.area) gaps.push("área");
  if (!client.startDate) gaps.push("início");
  if (!client.endDate) gaps.push("fim");
  if (!client.feeValue) gaps.push("honorários");
  if (!client.inssOriginalValue) gaps.push("INSS sem redução");
  if (!client.inssReducedValue) gaps.push("INSS com redução");
  return gaps;
}

function clientAttentionReasons(client = {}) {
  const reasons = [];
  const tasks = openClientTasks(client);
  const overdueTasks = tasks.filter((task) => isPastDate(task.dueDate));
  const deadlines = clientDeadlineSummary(client);
  if (overdueTasks.length) reasons.push({ label: `${overdueTasks.length} tarefa(s) atrasada(s)`, tone: "critical" });
  if (deadlines.today.length) reasons.push({ label: `${deadlines.today.length} prazo(s) hoje`, tone: "critical" });
  if (guideAwaitingPayment(client)) reasons.push({ label: "Guia aguardando pagamento", tone: "warning" });
  if (clientHasStatusName(client, ["Pendência do cliente", "Aguardando cliente"])) reasons.push({ label: "Pendência do cliente", tone: "warning" });
  if (!client.internalOwner) reasons.push({ label: "Sem responsável", tone: "warning" });
  if (isCurrentMonthPending(client)) reasons.push({ label: "Mês atual pendente", tone: "warning" });
  return reasons;
}

function clientUrgencyScore(client = {}) {
  if (isClientFinished(client)) return -100;
  const tasks = openClientTasks(client);
  const deadlines = clientDeadlineSummary(client);
  let score = 0;
  score += tasks.filter((task) => isPastDate(task.dueDate)).length * 100;
  score += deadlines.today.length * 90;
  score += deadlines.overdue.length * 80;
  score += deadlines.upcoming.length * 45;
  if (guideAwaitingPayment(client)) score += 55;
  if (clientHasStatusName(client, ["Pendência do cliente", "Aguardando cliente"])) score += 45;
  if (isCurrentMonthPending(client)) score += 35;
  if (!client.internalOwner) score += 30;
  score += Math.min(clientDataGaps(client).length * 4, 20);
  return score;
}

function nextDeadlineLabel(client = {}) {
  const dated = (client.deadlines || [])
    .filter((deadline) => deadline.date)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!dated.length) return "";
  const next = dated.find((deadline) => deadline.date >= localDateKey()) || dated[0];
  return `${next.title || "Prazo"}: ${formatShortDate(next.date)}`;
}

function filteredClients() {
  const query = normalize(el.searchInput.value);
  const clients = state.clients.filter((client) => {
    const haystack = normalize([
      client.clientName,
      client.fullName,
      client.cpf,
      client.phone,
      client.destination,
      client.workType,
      client.infoOwner,
      client.workResponsible,
      client.workResponsiblePhone,
      client.folderPath,
    ].join(" "));
    const matchesQuery = !query || haystack.includes(query);
    return matchesQuery && clientMatchesQuickFilter(client);
  });
  return sortClients(clients);
}

function clientMatchesQuickFilter(client) {
  if (activeClientQuickFilter === "finished") return isClientFinished(client);
  if (activeClientQuickFilter === "tasks") return !isClientFinished(client) && clientCurrentMonthOpenTasks(client).length > 0;
  if (activeClientQuickFilter === "deadlines") return clientOpenDeadlines(client).length > 0;
  if (activeClientQuickFilter === "no-status") return !getClientStatuses(client).length;
  return !isClientFinished(client);
}

function sortClients(clients) {
  const direction = activeClientSortDirection === "asc" ? 1 : -1;
  return clients.sort((a, b) => {
    let comparison = 0;
    if (activeClientSortKey === "name") comparison = compareClientText(a.clientName, b.clientName, direction);
    else if (activeClientSortKey === "state") comparison = compareClientText(a.state, b.state, direction);
    else if (activeClientSortKey === "area") comparison = (areaAmount(a.area) - areaAmount(b.area)) * direction;
    else if (activeClientSortKey === "created") comparison = (clientCreatedTime(a) - clientCreatedTime(b)) * direction;
    else if (activeClientSortKey === "updated") comparison = (clientUpdatedTime(a) - clientUpdatedTime(b)) * direction;
    else if (activeClientSortKey === "tasks") comparison = (clientCurrentMonthOpenTasks(a).length - clientCurrentMonthOpenTasks(b).length) * direction;
    else if (activeClientSortKey === "deadlines") comparison = (clientOpenDeadlines(a).length - clientOpenDeadlines(b).length) * direction;
    else comparison = (clientCreatedTime(a) - clientCreatedTime(b)) * direction;
    return comparison || compareClientText(a.clientName, b.clientName, 1);
  });
}

function compareClientText(leftValue, rightValue, direction) {
  const left = String(leftValue || "").trim();
  const right = String(rightValue || "").trim();
  if (!left && right) return 1;
  if (left && !right) return -1;
  return left.localeCompare(right, "pt-BR", { sensitivity: "base" }) * direction;
}

function clientCreatedTime(client) {
  const time = new Date(client.createdAt || client.updatedAt || 0).getTime();
  return Number.isFinite(time) ? time : 0;
}

function clientUpdatedTime(client) {
  const time = Date.parse(client.updatedAt);
  return Number.isFinite(time) ? time : clientCreatedTime(client);
}

function clientCreatedDate(client) {
  return formatClientListDate(clientCreatedTime(client));
}

function formatClientListDate(time) {
  return time ? new Date(time).toLocaleDateString("pt-BR") : "—";
}

function clientOpenTasks(client = {}) {
  return (client.tasks || []).filter((task) => localizeLabel(task.status) !== "Concluída");
}

function clientCurrentMonthOpenTasks(client = {}, month = currentMonthKey()) {
  return clientOpenTasks(client).filter((task) => !task.completedAt
    && !isCompletedTaskStatus(task.status)
    && typeof task.dueDate === "string" && task.dueDate.slice(0, 7) === month);
}

function clientOpenDeadlines(client = {}) {
  return (client.deadlines || []).filter((deadline) => !isCompletedTaskStatus(deadline.status));
}

function renderCompactClients(clients) {
  el.compactView.innerHTML = clients.length
    ? `
      <div class="compact-client-table">
        <div class="compact-client-head">
          ${clientSortHeader("name", "Cliente")}
          ${clientSortHeader("created", "Cadastro")}
          ${clientSortHeader("state", "UF")}
          ${clientSortHeader("area", "Área")}
          <span>Status</span>
          ${clientSortHeader("tasks", "Tarefas")}
          ${clientSortHeader("deadlines", "Prazos")}
          ${clientSortHeader("updated", "Última atualização")}
          <span></span>
        </div>
        ${clients.map((client, index) => renderCompactClientRow(client, index + 1)).join("")}
      </div>
    `
    : `<p class="empty-state">Nenhum cliente encontrado.</p>`;

  el.compactView.querySelectorAll("[data-client-sort-key]").forEach((button) => {
    button.addEventListener("click", () => setClientSort(button.dataset.clientSortKey));
  });
}

function clientSortHeader(key, label) {
  const isActive = activeClientSortKey === key;
  const icon = isActive
    ? activeClientSortDirection === "asc" ? "arrow-up" : "arrow-down"
    : "arrow-up-down";
  const directionLabel = isActive
    ? activeClientSortDirection === "asc" ? "crescente" : "decrescente"
    : "não ordenado";
  const sortLabel = key === "tasks" ? "Tarefas abertas neste mês" : label;
  return `
    <button
      class="compact-client-sort ${isActive ? "active" : ""}"
      type="button"
      data-client-sort-key="${key}"
      aria-label="Ordenar ${escapeAttr(sortLabel)}. Estado: ${directionLabel}."
      title="Ordenar por ${escapeAttr(sortLabel)}"
    >
      <span>${escapeHtml(label)}</span>
      <i data-lucide="${icon}"></i>
    </button>
  `;
}

function setClientSort(key, direction) {
  const defaultDirection = ["area", "created", "updated", "tasks", "deadlines"].includes(key) ? "desc" : "asc";
  activeClientSortDirection = direction || (activeClientSortKey === key
    ? activeClientSortDirection === "asc" ? "desc" : "asc"
    : defaultDirection);
  activeClientSortKey = key;
  el.clientOrderSelect.value = `${key}:${activeClientSortDirection}`;
  if (el.clientOrderSelect.selectedIndex < 0) el.clientOrderSelect.value = "";
  renderClients();
}

function renderCompactClientRow(client, position) {
  const statuses = getClientStatuses(client);
  const openTasks = clientCurrentMonthOpenTasks(client);
  const deadlines = clientOpenDeadlines(client);
  const workTitle = client.workTitle && client.workTitle !== "Obra principal" ? `${client.workTitle} | ` : "";
  const workLine = [workTitle ? workTitle.slice(0, -3) : "", destinationLabel(client)].filter(Boolean).join(" | ");
  const taskOwners = ownerSummary(openTasks.map((task) => task.ownerId));
  return `
    <button class="compact-client-row ${isClientFinished(client) ? "finished" : "active-work"}" type="button" data-open-client="${client.id}">
      <span class="compact-client-main">
        <span class="compact-client-position">${position}.</span>
        <span class="compact-client-name">
          <strong>${escapeHtml(compactClientDisplayName(client.clientName || "Cliente sem nome"))}</strong>
          <small>${escapeHtml(workLine)}</small>
          ${client.linkedRegularizationId ? `<small class="service-link-badge"><i data-lucide="link-2"></i> Também em Regularização</small>` : ""}
        </span>
      </span>
      <span class="compact-client-created">${escapeHtml(clientCreatedDate(client))}</span>
      <span class="compact-client-state">${escapeHtml(client.state || "--")}</span>
      <span class="compact-client-area">${escapeHtml(compactClientArea(client.area))}</span>
      <span class="compact-client-status">${compactStatusChips(statuses)}</span>
      ${
        openTasks.length
          ? `<span class="compact-client-count attention" title="${openTasks.length} tarefa(s) aberta(s) neste mês"><strong>${openTasks.length}</strong><small>${escapeHtml(taskOwners)}</small></span>`
          : `<span class="compact-client-empty" aria-label="Sem tarefas abertas neste mês">—</span>`
      }
      <span class="compact-client-deadline ${deadlines.length ? "has-value" : ""}" aria-label="${deadlines.length ? `${deadlines.length} prazo(s)` : "Sem prazos"}">${deadlines.length || "—"}</span>
      <span class="compact-client-updated">${escapeHtml(formatClientListDate(clientUpdatedTime(client)))}</span>
      <span class="compact-open-pill" aria-hidden="true"><i data-lucide="chevron-right"></i></span>
    </button>
  `;
}

function compactStatusChips(statuses) {
  if (!statuses.length) return "";
  const visible = statuses.slice(0, 2).map(compactStatusChip).join("");
  const remaining = statuses.length - 2;
  return `${visible}${remaining > 0 ? `<span class="chip neutral compact-overflow">+${remaining}</span>` : ""}`;
}

function clientStatusTone(value) {
  const name = normalize(value);
  const needsAction = name.includes("pendente")
    || name.includes("pendencia")
    || name.includes("para assinatura")
    || name.includes("aguardando pagamento")
    || ["cnd emitida", "finalizado"].includes(name);
  return needsAction ? "strong" : name.includes("aguardando") ? "neutral" : "soft";
}

function compactStatusChip(status) {
  const tone = clientStatusTone(status.name);
  return `<span class="chip compact-status-chip tone-${tone}"><span aria-hidden="true"></span>${escapeHtml(status.name)}</span>`;
}

function compactClientDisplayName(value) {
  const text = String(value || "").trim();
  if (!text || text !== text.toLocaleUpperCase("pt-BR")) return text;
  const particles = new Set(["da", "das", "de", "do", "dos", "e"]);
  const acronyms = new Set(["CNO", "CNPJ", "CPF", "DZ", "INSS"]);
  let wordIndex = 0;
  return text.replace(/\p{L}+/gu, (word) => {
    const lower = word.toLocaleLowerCase("pt-BR");
    const isFirst = wordIndex === 0;
    wordIndex += 1;
    if (!isFirst && particles.has(lower)) return lower;
    if (acronyms.has(word)) return word;
    return `${lower.charAt(0).toLocaleUpperCase("pt-BR")}${lower.slice(1)}`;
  });
}

function compactClientArea(value) {
  const text = String(value || "").trim();
  if (!text) return "—";
  return onlyDigits(text) ? formatAreaTotal(areaAmount(text)) : text;
}

function bindClientQuickActions() {
  document.querySelectorAll("[data-quick-client-action]").forEach((button) => {
    button.onclick = (event) => {
      event.stopPropagation();
      handleClientQuickAction(button.dataset.clientId, button.dataset.quickClientAction);
    };
  });
}

function handleClientQuickAction(clientId, action) {
  const client = state.clients.find((item) => item.id === clientId);
  if (!client) return;
  if (action === "task") {
    openClient(cloneData(client));
    switchTab("tasksTab");
    openClientTaskDialog();
    return;
  }
  if (action === "deadline") {
    openClient(cloneData(client));
    switchTab("tasksTab");
    openClientDeadlineDialog();
    return;
  }
  if (action === "note") {
    openClient(cloneData(client));
    switchTab("notesTab");
    window.setTimeout(() => el.newNoteText?.focus(), 80);
    return;
  }
  if (action === "waiting") {
    const status = ensureStatusByName("Pendência do cliente", "#b91c1c");
    client.statusIds = [...new Set([...(client.statusIds || []), status.id])];
    client.updatedAt = new Date().toISOString();
    recordActivity("status", `Marcou pendência do cliente em ${client.clientName || "cliente"}.`, status.name, {
      clientId: client.id,
      clientName: client.clientName,
      importanceReason: "Pendência do cliente",
    });
    saveState();
    renderAll();
    return;
  }
  if (action === "whatsapp") {
    let digits = onlyDigits(client.phone);
    const ddd = onlyDigits(client.whatsappDdd);
    if (digits.length <= 9 && ddd) digits = `${ddd}${digits}`;
    if (!digits) {
      alert("Este cliente ainda não tem telefone cadastrado.");
      return;
    }
    window.open(`https://wa.me/55${digits}`, "_blank", "noopener");
    return;
  }
  if (action === "folder") {
    if (!client.folderPath) {
      alert("Este cliente ainda não tem pasta cadastrada.");
      return;
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(client.folderPath).then(
        () => alert("Caminho da pasta copiado."),
        () => prompt("Copie o caminho da pasta:", client.folderPath)
      );
      return;
    }
    prompt("Copie o caminho da pasta:", client.folderPath);
  }
}

function ensureStatusByName(name, color = "#009f7f") {
  const existing = state.statuses.find((status) => normalize(status.name) === normalize(name));
  if (existing) return existing;
  const status = { id: id(), name, color };
  state.statuses.push(status);
  return status;
}

function moveTaskPeriod(direction) {
  const nextDate = new Date(activeTaskDate);
  nextDate.setDate(nextDate.getDate() + (direction * 7));
  activeTaskDate = nextDate;
  renderTaskCenter();
}

function openClientById(clientId) {
  const client = state.clients.find((item) => item.id === clientId);
  if (client) openClient(cloneData(client));
}

function openClient(client) {
  activeClient = client;
  activeClientWorkFilter = "all";
  activeClientNoteSearch = "";
  newClientNotePinned = false;
  if (el.newNoteAuthor) el.newNoteAuthor.value = "";
  setNewNoteAuthorError(false);
  visibleHistoryCount = 20;
  activeHistoryFilter = "all";
  activeClient.documentType = documentTypeForClient(activeClient);
  activeClient.cpf = formatFieldValue("cpf", activeClient.cpf || "");
  activeClient.cno = formatFieldValue("cno", activeClient.cno || "");
  activeClient.phone = formatFieldValue("phone", activeClient.phone || "");
  activeClient.workResponsiblePhone = formatFieldValue("workResponsiblePhone", activeClient.workResponsiblePhone || "");
  activeClient.area = formatFieldValue("area", activeClient.area || "");
  normalizeClientSelectValues(activeClient);
  el.clientDialogTitle.textContent = compactClientDisplayName(client.clientName) || "Novo cliente";
  renderClientDialogMeta();
  setStatusPickerExpanded(false);
  setDestinationMenuExpanded(false);
  renderUserSelects();
  fillClientFields();
  renderClientDocumentCopy();
  renderClientCnoCopy();
  renderDestinationOptions();
  renderClientWorkControls();
  renderClientWorkDuration();
  renderActiveStatuses();
  renderStatusPicker();
  renderMonthlyTable();
  renderTasks();
  if (el.noteSearchInput) el.noteSearchInput.value = "";
  renderNewNotePinButton();
  renderNotes();
  renderHistory();
  renderFinanceMessages();
  renderClientSummaryPending();
  syncReferralCommissionFields();
  renderInssReduction();
  switchTab("summaryTab");
  el.clientDialog.showModal();
  refreshIcons();
}

function fillClientFields() {
  document.querySelectorAll("[data-field]").forEach((input) => {
    const field = input.dataset.field;
    const value = activeClient[field] || "";
    if (field === "clientName") input.value = compactClientDisplayName(value);
    else if (field === "area") input.value = areaInputValue(value);
    else if (input.hasAttribute("data-currency-compact")) input.value = currencyInputValue(value);
    else input.value = value;
  });
}

function renderClientDialogMeta() {
  if (!el.clientDialogMeta || !activeClient) return;
  const startDate = activeClient.startDate ? formatDate(activeClient.startDate) : "";
  const endDate = activeClient.endDate ? formatDate(activeClient.endDate) : "";
  const workPeriod = startDate && endDate ? `${startDate} a ${endDate}` : startDate || endDate;
  const details = [
    destinationLabel(activeClient),
    activeClient.state,
    activeClient.area,
    workPeriod,
  ].filter(Boolean);
  el.clientDialogMeta.textContent = details.join(" · ");
}

function renderClientSummaryPending() {
  if (!el.clientSummaryPending || !activeClient) return;
  const tasks = clientOpenTasks(activeClient);
  const deadlines = clientOpenDeadlines(activeClient);
  const monthly = activeClient.monthly || [];
  const paidGuides = monthly.filter((row) => row.guidePaid).length;
  const nextTask = tasks
    .filter((task) => task.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  const nextDeadline = deadlines
    .filter((deadline) => deadline.date)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const rows = [
    {
      icon: "list-checks",
      label: "Tarefas pendentes",
      hint: nextTask ? `Próxima vence em ${formatDate(nextTask.dueDate)}` : "Nenhuma tarefa com data",
      value: tasks.length,
    },
    {
      icon: "calendar-days",
      label: "Prazos",
      hint: nextDeadline ? `Próximo: ${nextDeadline.title || formatDate(nextDeadline.date)}` : deadlines.length ? "Sem data definida" : "Nenhum prazo em aberto",
      value: deadlines.length,
    },
    {
      icon: "chart-column",
      label: "Guias pagas no controle mensal",
      hint: monthly.length ? `${paidGuides} de ${monthly.length} competências` : "Sem competências cadastradas",
      value: monthly.length ? `${paidGuides} de ${monthly.length}` : "0",
      progress: monthly.length ? (paidGuides / monthly.length) * 100 : 0,
    },
  ];
  el.clientSummaryPending.innerHTML = rows.map((row) => `
    <article>
      <span><i data-lucide="${row.icon}"></i></span>
      <div>
        <strong>${escapeHtml(row.label)}</strong>
        <small>${escapeHtml(row.hint)}</small>
        ${row.progress !== undefined ? `<span class="summary-pending-progress" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, row.progress))}%"></i></span>` : ""}
      </div>
      <b>${escapeHtml(String(row.value))}</b>
    </article>
  `).join("");
}

function renderDestinationOptions() {
  const selected = new Set(destinationList(activeClient.destination));
  document.querySelectorAll("[data-destination-option]").forEach((input) => {
    input.checked = selected.has(input.value);
  });
  renderDestinationSelection();
}

function syncDestinationOptions() {
  if (!activeClient) return;
  activeClient.destination = Array.from(document.querySelectorAll("[data-destination-option]:checked"))
    .map((input) => input.value)
    .join(" + ");
  renderDestinationSelection();
  renderClientDialogMeta();
}

function renderDestinationSelection() {
  if (!el.clientDestinationSelection || !activeClient) return;
  const selected = destinationList(activeClient.destination);
  el.clientDestinationSelection.innerHTML = selected.length
    ? selected.map((destination) => `
      <span class="client-destination-chip">
        ${escapeHtml(destination)}
        <button type="button" data-remove-destination="${escapeHtml(destination)}" aria-label="Remover ${escapeHtml(destination)}">
          <i data-lucide="x"></i>
        </button>
      </span>
    `).join("")
    : '<span class="client-destination-placeholder">Selecionar destinação</span>';
  refreshIcons();
}

function setDestinationMenuExpanded(expanded) {
  if (!el.clientDestinationMenu || !el.clientDestinationToggle) return;
  el.clientDestinationMenu.hidden = !expanded;
  el.clientDestinationToggle.setAttribute("aria-expanded", String(expanded));
  el.clientDestinationToggle.classList.toggle("is-open", expanded);
}

function renderClientWorkControls() {
  if (!activeClient) return;
  document.querySelectorAll("[data-client-choice-field]").forEach((button) => {
    const selected = activeClient[button.dataset.clientChoiceField] === button.dataset.clientChoiceValue;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderClientWorkDuration() {
  if (!el.clientWorkDuration || !activeClient?.startDate || !activeClient?.endDate) {
    if (el.clientWorkDuration) el.clientWorkDuration.hidden = true;
    return;
  }
  const start = new Date(`${activeClient.startDate}T00:00:00`);
  const end = new Date(`${activeClient.endDate}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    el.clientWorkDuration.hidden = true;
    return;
  }
  const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "ano" : "anos"}`);
  if (remainingMonths) parts.push(`${remainingMonths} ${remainingMonths === 1 ? "mês" : "meses"}`);
  const detail = parts.length ? ` <span>(${parts.join(" e ")})</span>` : "";
  el.clientWorkDuration.innerHTML = `<i data-lucide="clock-3"></i> Duração: <strong>${months} ${months === 1 ? "mês" : "meses"}</strong>${detail}`;
  el.clientWorkDuration.hidden = false;
  refreshIcons();
}

function renderInssReduction() {
  if (!activeClient || !el.inssReductionSummary || !el.inssReductionResults) return;
  const values = inssReductionValues(activeClient);
  const reduction = Number.isFinite(values.reductionPercentValue)
    ? Math.max(0, Math.min(100, values.reductionPercentValue))
    : 0;
  const remaining = Number.isFinite(values.remainingPercentValue)
    ? Math.max(0, Math.min(100, values.remainingPercentValue))
    : 0;
  const installmentCount = Number(activeClient.installments);
  const hasNoInstallments = normalize(activeClient.installments) === "sem parcelas";
  const isInstallmentPlan = Number.isFinite(installmentCount) && installmentCount > 1;
  const paymentCondition = isInstallmentPlan
    ? "Parcelado"
    : activeClient.installments
      ? "À vista"
      : "Condição não informada";
  const installmentLabel = Number.isFinite(installmentCount) && installmentCount > 0
    ? `${installmentCount}x ${calculatedCurrency(values.feeAmount === null ? null : values.feeAmount / installmentCount)}`
    : hasNoInstallments
      ? "Sem parcelas"
      : "Parcelas não informadas";
  const paymentMethod = activeClient.paymentMethod || "Forma não informada";
  const financeStatus = activeClient.financeStatus || "Não informado";

  el.inssReductionSummary.innerHTML = `
    <header class="summary-reduction-heading">
      <p>Redução do INSS</p>
      <div class="summary-reduction-rate">
        <span class="summary-reduction-ring" style="--summary-reduction:${reduction}" aria-hidden="true"><i></i></span>
        <div><strong>${escapeHtml(values.reductionPercent)}</strong><small>de redução</small></div>
      </div>
    </header>
    <div class="summary-reduction-amounts">
      <article><span><i></i>Sem redução</span><strong>${escapeHtml(values.original)}</strong></article>
      <article><span><i></i>Com redução</span><strong>${escapeHtml(values.reduced)}</strong></article>
    </div>
    <div class="summary-reduction-track" aria-hidden="true">
      <i class="remaining" style="width:${remaining}%"></i>
      <i class="reduced" style="width:${reduction}%"></i>
    </div>
    <div class="summary-reduction-scale">
      <span>${escapeHtml(calculatedPercent(values.remainingPercentValue))} a recolher</span>
      <span>${escapeHtml(values.reductionPercent)} reduzido</span>
    </div>
    <div class="summary-reduction-economy">
      <span>Economia</span><strong>${escapeHtml(values.grossEconomy)}</strong>
    </div>
    <div class="summary-finance-overview">
      <div class="summary-finance-heading"><span>Honorários</span><strong>${escapeHtml(values.fee)}</strong></div>
      <div class="summary-finance-tags">
        <span class="summary-finance-tag">Condição <strong>${escapeHtml(paymentCondition)}</strong></span>
        <span class="summary-finance-tag">${escapeHtml(installmentLabel)}</span>
        <span class="summary-finance-tag">Forma <strong>${escapeHtml(paymentMethod)}</strong></span>
      </div>
      <div class="summary-finance-status"><span>Status financeiro</span><strong>${escapeHtml(financeStatus)}</strong></div>
    </div>
    <button class="summary-finance-link" type="button" data-open-finance-summary>
      Ver financeiro <i data-lucide="chevron-right"></i>
    </button>
  `;
  el.inssReductionSummary.querySelector("[data-open-finance-summary]")?.addEventListener("click", () => switchTab("financeTab"));
  el.inssReductionResults.innerHTML = `<span>Economia</span><strong>${escapeHtml(values.grossEconomy)}</strong>`;
  const rate = document.getElementById("financeReductionRate");
  if (rate) {
    rate.innerHTML = `<i class="client-finance-rate-ring" style="--finance-reduction:${reduction}" aria-hidden="true"><b></b></i><strong>${escapeHtml(values.reductionPercent)}</strong><span>de redução</span>`;
  }
  const track = document.getElementById("financeReductionTrack");
  if (track) {
    track.querySelector(".remaining").style.width = `${remaining}%`;
    track.querySelector(".reduced").style.width = `${reduction}%`;
  }
  renderClientFinanceWorkspace(values);
  refreshIcons();
}

function renderClientFinanceWorkspace(values) {
  if (!activeClient) return;
  const automaticCardPayment = applyAutomaticCreditCardPaymentState(activeClient);
  const count = financeInstallmentCount(activeClient.installments);
  activeClient.financePaidInstallments = normalizeFinancePaidInstallments(
    activeClient.financePaidInstallments,
    activeClient.installments,
    activeClient.financeStatus
  );
  const paidCount = activeClient.financePaidInstallments;
  const schedule = financeInstallmentSchedule(activeClient, values.feeAmount, count, paidCount);
  const installmentCount = document.getElementById("financeInstallmentCount");
  const installmentsList = document.getElementById("financeInstallmentsList");
  const paidProgress = document.getElementById("financePaidProgress");
  const paidSummary = document.getElementById("financePaidSummary");
  const nextPayment = document.getElementById("financeNextPayment");
  const feePercent = document.getElementById("financeFeePercent");

  if (installmentCount) installmentCount.textContent = `${count}x`;
  document.querySelectorAll("[data-finance-condition]").forEach((button) => {
    const active = button.dataset.financeCondition === (count > 1 ? "installments" : "cash");
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-finance-payment-method]").forEach((button) => {
    const active = button.dataset.financePaymentMethod === activeClient.paymentMethod;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector(".client-finance-status-select")?.setAttribute("data-status", normalize(activeClient.financeStatus || "em andamento").replace(/\s+/g, "-"));
  const statusInput = document.querySelector('select[data-field="financeStatus"]');
  if (statusInput && automaticCardPayment) statusInput.value = "Pago";

  if (installmentsList) {
    installmentsList.innerHTML = schedule.map((installment) => `
      <article class="client-finance-installment ${installment.overdue ? "overdue" : ""}">
        <span class="client-finance-installment-number">${installment.index + 1}ª</span>
        <strong class="client-finance-installment-amount">${escapeHtml(installment.amountLabel)}</strong>
        <time datetime="${escapeHtml(installment.dateKey || "")}">${escapeHtml(installment.dateLabel)}${installment.dateKey ? '<i data-lucide="calendar-days"></i>' : ""}</time>
        <button class="client-finance-installment-status ${installment.statusClass}" type="button" data-finance-installment-index="${installment.index}" aria-pressed="${installment.paid}" ${automaticCardPayment ? 'disabled title="Parcelas no cartão são consideradas pagas automaticamente"' : ""}>
          ${installment.paid ? '<i data-lucide="check"></i>' : ""}${escapeHtml(installment.statusLabel)}
        </button>
      </article>
    `).join("");
    installmentsList.querySelectorAll("[data-finance-installment-index]").forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.financeInstallmentIndex);
        const currentPaid = normalizeFinancePaidInstallments(activeClient.financePaidInstallments, activeClient.installments, activeClient.financeStatus);
        activeClient.financePaidInstallments = index < currentPaid ? index : index + 1;
        activeClient.financeStatus = activeClient.financePaidInstallments >= count
          ? "Pago"
          : activeClient.financeStatus === "Pago" || !activeClient.financeStatus
            ? "Em andamento"
            : activeClient.financeStatus;
        const statusInput = document.querySelector('select[data-field="financeStatus"]');
        if (statusInput) statusInput.value = activeClient.financeStatus;
        renderInssReduction();
      });
    });
  }

  const progress = count ? (paidCount / count) * 100 : 0;
  if (paidProgress) paidProgress.style.width = `${progress}%`;
  if (paidSummary) {
    const received = values.feeAmount === null ? null : (values.feeAmount / count) * paidCount;
    paidSummary.innerHTML = `<strong>${escapeHtml(calculatedCurrency(received))}</strong> de ${escapeHtml(values.fee)} recebidos`;
  }
  const upcoming = schedule.find((installment) => !installment.paid);
  if (nextPayment) {
    nextPayment.textContent = upcoming
      ? `${upcoming.dateLabel} · ${upcoming.amountLabel}`
      : values.feeAmount === null
        ? "Não informado"
        : "Tudo recebido";
  }
  if (feePercent) {
    const percent = values.grossEconomyAmount && values.feeAmount !== null
      ? (values.feeAmount / values.grossEconomyAmount) * 100
      : null;
    feePercent.textContent = calculatedPercent(percent);
  }
}

function financeInstallmentSchedule(client, feeAmount, count, paidCount) {
  const amount = feeAmount === null ? null : feeAmount / count;
  return Array.from({ length: count }, (_, index) => {
    const dateKey = financeInstallmentDateKey(client.contractClosedDate, index);
    const paid = index < paidCount;
    const overdue = !paid && Boolean(dateKey) && dateKey < localDateKey();
    return {
      index,
      paid,
      overdue,
      dateKey,
      dateLabel: dateKey ? formatDate(dateKey) : "Sem data",
      amountLabel: calculatedCurrency(amount),
      statusClass: paid ? "paid" : overdue ? "overdue" : "planned",
      statusLabel: paid ? "Paga" : overdue ? "Atrasada" : "Prevista",
    };
  });
}

function financeInstallmentDateKey(baseDate, offset) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(baseDate || "")) return "";
  const [year, month, day] = baseDate.split("-").map(Number);
  const firstOfMonth = new Date(year, month - 1 + offset, 1);
  const lastDay = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth() + 1, 0).getDate();
  const installmentDate = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth(), Math.min(day, lastDay));
  return `${installmentDate.getFullYear()}-${String(installmentDate.getMonth() + 1).padStart(2, "0")}-${String(installmentDate.getDate()).padStart(2, "0")}`;
}

function reductionValue(label, value, modifier = "") {
  return `
    <article class="reduction-value ${modifier}">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </article>
  `;
}

function inssReductionValues(client) {
  const original = currencyAmount(client.inssOriginalValue);
  const reduced = currencyAmount(client.inssReducedValue);
  const fee = currencyAmount(client.feeValue);
  const hasValues = original !== null && reduced !== null;
  const grossEconomy = hasValues ? original - reduced : null;
  const totalWithFees = reduced !== null && fee !== null ? reduced + fee : null;
  const netEconomy = original !== null && totalWithFees !== null ? original - totalWithFees : null;
  const reductionPercent = hasValues && original ? (grossEconomy / original) * 100 : null;
  const remainingPercent = hasValues && original ? (reduced / original) * 100 : null;

  return {
    original: calculatedCurrency(original),
    reduced: calculatedCurrency(reduced),
    grossEconomy: calculatedCurrency(grossEconomy),
    totalWithFees: calculatedCurrency(totalWithFees),
    netEconomy: calculatedCurrency(netEconomy),
    reductionPercent: calculatedPercent(reductionPercent),
    remainingPercentValue: remainingPercent,
    reductionPercentValue: reductionPercent,
    feeAmount: fee,
    fee: calculatedCurrency(fee),
    grossEconomyAmount: grossEconomy,
  };
}

function renderOperationalChecklist() {
  if (!activeClient || !el.operationalChecklist) return;
  const items = operationalChecklistItems(activeClient);
  el.operationalChecklist.innerHTML = items
    .map(
      (item) => `
        <article class="checklist-item ${item.done ? "done" : "pending"}">
          <i data-lucide="${item.done ? "check" : "circle"}"></i>
          <div>
            <strong>${escapeHtml(item.label)}</strong>
            <span>${escapeHtml(item.hint)}</span>
          </div>
        </article>
      `
    )
    .join("");
  refreshIcons();
}

function operationalChecklistItems(client = {}) {
  const monthlyRow = currentMonthRow(client);
  const monthly = monthlyStatusProgress(monthlyRow);
  return [
    {
      label: "Contrato",
      done: Boolean(client.contractClosedDate || clientHasStatusName(client, ["Contrato pago"])),
      hint: client.contractClosedDate ? `Fechado em ${formatDate(client.contractClosedDate)}` : "Sem fechamento informado",
    },
    {
      label: "Procuração",
      done: documentIsReady(client, ["procuração", "e-cac"]) || !clientHasStatusName(client, ["Procuração e-CAC pendente"]),
      hint: clientHasStatusName(client, ["Procuração e-CAC pendente"]) ? "Pendente no status" : "Sem pendência marcada",
    },
    {
      label: "Docs da obra",
      done: documentIsReady(client, ["alvará", "habite", "obra"]) || !clientHasStatusName(client, ["Documentos da obra pendentes"]),
      hint: clientHasStatusName(client, ["Documentos da obra pendentes"]) ? "Documentos pendentes" : "Sem pendência marcada",
    },
    {
      label: "CNO",
      done: documentIsReady(client, ["cno"]) || !clientHasStatusName(client, ["CNO pendente"]),
      hint: clientHasStatusName(client, ["CNO pendente"]) ? "CNO pendente" : "Sem pendência marcada",
    },
    {
      label: "Trabalhadores",
      done: Boolean(client.workersNotes || (client.workerMessages || []).length),
      hint: client.workersNotes || (client.workerMessages || []).length ? "Informações registradas" : "Sem registro",
    },
    {
      label: "Recibos",
      done: Boolean(monthlyRow && monthlyRow.receiptSent && monthlyRow.receiptSigned),
      hint: monthlyRow ? "Competência atual conferida" : "Sem mês atual",
    },
    {
      label: "eSocial",
      done: Boolean(monthlyRow && monthlyRow.remunerationSent),
      hint: monthlyRow?.remunerationSent ? "Remuneração enviada" : "Remuneração pendente",
    },
    {
      label: "Guia",
      done: Boolean(monthlyRow && monthlyRow.guideIssued && monthlyRow.guideSent && monthlyRow.guidePaid),
      hint: monthlyRow ? `${monthly.doneCount}/${monthly.total} etapas do mês` : "Sem competência atual",
    },
    {
      label: "Receita",
      done: clientHasStatusName(client, ["CND emitida"]) || clientHasStatusName(client, ["Aguardando decisão Receita"]),
      hint: clientHasStatusName(client, ["CND emitida"]) ? "CND emitida" : "Acompanhar requerimento",
    },
    {
      label: "CND",
      done: clientHasStatusName(client, ["CND emitida"]),
      hint: clientHasStatusName(client, ["CND emitida"]) ? "Emitida" : "Não emitida",
    },
    {
      label: "NF",
      done: !clientHasStatusName(client, ["NF pendente"]),
      hint: clientHasStatusName(client, ["NF pendente"]) ? "NF pendente" : "Sem pendência marcada",
    },
  ];
}

function documentIsReady(client = {}, keywords = []) {
  return (client.documents || []).some((doc) => {
    const name = normalize(doc.name);
    const matches = keywords.some((keyword) => name.includes(normalize(keyword)));
    const status = normalize(doc.status);
    return matches && ["recebido", "aprovado", "nao possui"].some((ready) => status.includes(ready));
  });
}

function renderUserSelects() {
  document.querySelectorAll('select[data-field="internalOwner"]').forEach((select) => {
    const selected = activeClient.internalOwner || currentUser.id;
    select.innerHTML = userOptions(selected);
    select.value = selected;
    activeClient.internalOwner = select.value;
  });
}

function setStatusPickerExpanded(expanded) {
  if (!el.statusPicker) return;
  const isExpanded = Boolean(expanded);
  el.statusPicker.hidden = !isExpanded;
  el.openStatusPicker?.setAttribute("aria-expanded", String(isExpanded));
  el.addStatusFromSummary?.setAttribute("aria-expanded", String(isExpanded));
  el.openStatusPicker?.classList.toggle("expanded", isExpanded);
  if (el.statusPickerToggleLabel) {
    el.statusPickerToggleLabel.textContent = isExpanded ? "Ocultar opções" : "Exibir opções";
  }
}

function clientSummaryStatusTone(status = {}) {
  const name = normalize(typeof status === "string" ? status : status.name);
  const color = String(typeof status === "string" ? "" : status.color || "").toLowerCase();
  const savedTone = Object.entries(CLIENT_STATUS_THEME).find(([, theme]) => theme.color.toLowerCase() === color)?.[0];
  if (savedTone) return savedTone;
  if (["finalizado", "cnd emitida", "contrato pago", "guia paga", "concluido", "concluida"].some((value) => name.includes(value))) {
    return "complete";
  }
  if (name.includes("aguardando") || name.includes("para assinatura")) return "waiting";
  if (name.includes("pendente") || name.includes("pendencia") || name.includes("atrasad")) return "pending";
  return "progress";
}

function summaryStatusChip(status, removable = false) {
  const tone = clientSummaryStatusTone(status);
  return `
    <span class="summary-status-chip tone-${tone}">
      <i aria-hidden="true"></i>
      <span>${escapeHtml(status.name)}</span>
      ${removable ? `<button type="button" aria-label="Remover ${escapeAttr(status.name)}" data-remove-status="${escapeAttr(status.id)}"><i data-lucide="x"></i></button>` : ""}
    </span>
  `;
}

function statusToneSwatches(selectedTone, statusId = "") {
  return Object.entries(CLIENT_STATUS_THEME).map(([tone, theme]) => `
    <button
      class="status-tone-swatch tone-${tone} ${tone === selectedTone ? "selected" : ""}"
      type="button"
      data-status-tone="${tone}"
      ${statusId ? `data-set-status-tone="${escapeAttr(statusId)}"` : "data-new-status-tone"}
      aria-label="${escapeAttr(theme.label)}"
      aria-pressed="${tone === selectedTone}"
      title="${escapeAttr(theme.label)}"
    ></button>
  `).join("");
}

function renderActiveStatuses() {
  const statuses = getClientStatuses(activeClient);
  if (el.activeStatusCount) el.activeStatusCount.textContent = String(statuses.length);
  if (el.clientDialogHeaderStatuses) {
    const visibleStatuses = statuses.slice(0, 2).map((status) => summaryStatusChip(status)).join("");
    const remaining = statuses.length - 2;
    el.clientDialogHeaderStatuses.innerHTML = `${visibleStatuses}${remaining > 0 ? `<span class="summary-status-overflow">+${remaining}</span>` : ""}`;
  }
  el.activeStatusList.innerHTML = statuses.length
    ? statuses.map((status) => summaryStatusChip(status, true)).join("")
    : `<p class="empty-state compact">Nenhum status ativo.</p>`;

  el.activeStatusList.querySelectorAll("[data-remove-status]").forEach((button) => {
    button.addEventListener("click", async () => {
      activeClient.statusIds = activeClient.statusIds.filter((idValue) => idValue !== button.dataset.removeStatus);
      renderActiveStatuses();
      renderStatusPicker();
      await persistActiveClient();
    });
  });
  refreshIcons();
}

function renderStatusPicker() {
  const active = new Set(activeClient.statusIds || []);
  el.statusPicker.innerHTML = `
    <div class="status-picker-heading">
      <div><strong>Todos os status</strong><span>Ative, renomeie ou escolha uma tonalidade do tema.</span></div>
    </div>
    <div class="status-editor-list">
      ${state.statuses
        .map(
          (status) => `
            <div class="status-editor-row" data-status-editor="${status.id}">
              <label class="status-toggle">
                <input type="checkbox" ${active.has(status.id) ? "checked" : ""} data-toggle-status="${status.id}" />
                <span>Ativo</span>
              </label>
              <input value="${escapeAttr(status.name)}" data-status-editor-field="name" aria-label="Nome do status" />
              <div class="status-tone-swatches" role="group" aria-label="Tonalidade de ${escapeAttr(status.name)}">
                ${statusToneSwatches(clientSummaryStatusTone(status), status.id)}
              </div>
              <button class="icon-button" type="button" data-remove-global-status="${status.id}" aria-label="Remover status"><i data-lucide="trash-2"></i></button>
            </div>
          `
        )
        .join("")}
      <div class="status-editor-row new-status-row">
        <span class="status-editor-new-label">Novo</span>
        <input id="newStatusName" type="text" placeholder="Novo status" />
        <div id="newStatusTone" class="status-tone-swatches" role="group" aria-label="Tonalidade do novo status" data-selected-tone="progress">
          ${statusToneSwatches("progress")}
        </div>
        <button id="createStatusFromCard" class="small-button" type="button"><i data-lucide="plus"></i> Criar</button>
      </div>
    </div>
  `;

  el.statusPicker.querySelectorAll("[data-toggle-status]").forEach((checkbox) => {
    checkbox.addEventListener("change", async () => {
      if (checkbox.checked) {
        activeClient.statusIds = [...new Set([...(activeClient.statusIds || []), checkbox.dataset.toggleStatus])];
      } else {
        activeClient.statusIds = (activeClient.statusIds || []).filter((idValue) => idValue !== checkbox.dataset.toggleStatus);
      }
      renderActiveStatuses();
      await persistActiveClient();
    });
  });

  el.statusPicker.querySelectorAll("[data-status-editor]").forEach((row) => {
    const status = state.statuses.find((item) => item.id === row.dataset.statusEditor);
    row.querySelectorAll("[data-status-editor-field]").forEach((input) => {
      input.addEventListener("input", () => {
        status[input.dataset.statusEditorField] = input.value;
        saveState();
        renderClients();
        renderActiveStatuses();
      });
    });
  });

  el.statusPicker.querySelectorAll("[data-set-status-tone]").forEach((button) => {
    button.addEventListener("click", () => {
      const status = state.statuses.find((item) => item.id === button.dataset.setStatusTone);
      const theme = CLIENT_STATUS_THEME[button.dataset.statusTone];
      if (!status || !theme) return;
      status.color = theme.color;
      button.parentElement.querySelectorAll("[data-status-tone]").forEach((swatch) => {
        const isSelected = swatch === button;
        swatch.classList.toggle("selected", isSelected);
        swatch.setAttribute("aria-pressed", String(isSelected));
      });
      saveState();
      renderClients();
      renderActiveStatuses();
    });
  });

  el.statusPicker.querySelectorAll("[data-new-status-tone]").forEach((button) => {
    button.addEventListener("click", () => {
      const control = document.getElementById("newStatusTone");
      control.dataset.selectedTone = button.dataset.statusTone;
      control.querySelectorAll("[data-status-tone]").forEach((swatch) => {
        const isSelected = swatch === button;
        swatch.classList.toggle("selected", isSelected);
        swatch.setAttribute("aria-pressed", String(isSelected));
      });
    });
  });

  el.statusPicker.querySelectorAll("[data-remove-global-status]").forEach((button) => {
    button.addEventListener("click", async () => {
      state.statuses = state.statuses.filter((status) => status.id !== button.dataset.removeGlobalStatus);
      state.clients.forEach((client) => {
        client.statusIds = (client.statusIds || []).filter((statusId) => statusId !== button.dataset.removeGlobalStatus);
      });
      activeClient.statusIds = (activeClient.statusIds || []).filter((statusId) => statusId !== button.dataset.removeGlobalStatus);
      renderClients();
      renderActiveStatuses();
      renderStatusPicker();
      await persistActiveClient();
    });
  });

  document.getElementById("createStatusFromCard")?.addEventListener("click", async () => {
    const nameInput = document.getElementById("newStatusName");
    const name = nameInput.value.trim();
    if (!name) return;
    const selectedTone = document.getElementById("newStatusTone")?.dataset.selectedTone || "progress";
    const status = { id: id(), name, color: CLIENT_STATUS_THEME[selectedTone]?.color || CLIENT_STATUS_THEME.progress.color };
    state.statuses.push(status);
    activeClient.statusIds = [...new Set([...(activeClient.statusIds || []), status.id])];
    renderClients();
    renderActiveStatuses();
    renderStatusPicker();
    await persistActiveClient();
  });
  refreshIcons();
}

function renderMonthlyTable() {
  const rows = [...(activeClient.monthly || [])].sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
  const groups = new Map();
  rows.forEach((row) => {
    const year = isValidMonthlyCompetence(row.month) ? row.month.slice(0, 4) : "Competência pendente";
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(row);
  });
  el.monthlyTable.innerHTML = rows.length
    ? Array.from(groups.entries()).map(([year, yearRows]) => {
        const completedMonths = yearRows.filter((row) => monthlyStatusProgress(row).done).length;
        const yearPercent = yearRows.length ? Math.round((completedMonths / yearRows.length) * 100) : 0;
        const yearSummary = year === "Competência pendente"
          ? "Mês e ano não informados"
          : `${completedMonths} de ${yearRows.length} ${yearRows.length === 1 ? "mês concluído" : "meses concluídos"}`;
        return `
          <tr class="monthly-year-row">
            <th colspan="9" scope="rowgroup">
              <span class="monthly-year-summary">
                <strong>${escapeHtml(year)}</strong>
                <span>${escapeHtml(yearSummary)}</span>
                <i aria-hidden="true"><b style="width:${yearPercent}%"></b></i>
              </span>
            </th>
          </tr>
          ${yearRows.map(renderMonthlyRow).join("")}
        `;
      }).join("")
    : '<tr class="monthly-empty-row"><td colspan="9">Nenhuma competência mensal cadastrada.</td></tr>';

  document.querySelectorAll("[data-month-row]").forEach((tr) => {
    const row = activeClient.monthly.find((item) => item.id === tr.dataset.monthRow);
    tr.querySelectorAll("[data-month-field]").forEach((input) => {
      if (input.dataset.monthField === "month") {
        const validate = () => {
          input.dataset.monthEdited = "true";
          const message = monthlyCompetenceError(input.value, row.id, activeClient.monthly);
          input.setCustomValidity(message);
          input.setAttribute("aria-invalid", String(Boolean(message)));
          input.closest("label").querySelector("span").textContent = monthlyMonthLabel(input.value);
          return !message;
        };
        input.addEventListener("input", validate);
        input.addEventListener("change", () => {
          if (!validate()) {
            input.reportValidity();
            return;
          }
          row.month = input.value;
          renderMonthlyTable();
        });
        return;
      }
      if (input.dataset.monthField === "notes") {
        input.addEventListener("input", () => {
          row.notes = input.value;
          if (!isValidMonthlyCompetence(row.month)) tr.querySelector('[data-month-field="month"]').dataset.monthEdited = "true";
        });
      }
      input.addEventListener("change", () => {
        if (!isValidMonthlyCompetence(row.month)) {
          const monthInput = tr.querySelector('[data-month-field="month"]');
          monthInput.dataset.monthEdited = "true";
          monthInput.reportValidity();
          if (input.type === "checkbox") input.checked = Boolean(row[input.dataset.monthField]);
          return;
        }
        row[input.dataset.monthField] = input.type === "checkbox" ? input.checked : input.value;
        if (input.type === "checkbox" || input.dataset.monthField === "month") renderMonthlyTable();
      });
    });
  });
  document.querySelectorAll("[data-month-toggle-all]").forEach((button) => {
    button.onclick = () => toggleAllMonthlyField(button.dataset.monthToggleAll);
  });
  renderMonthlyRangeSummary(rows);
  renderMonthlyProgressList(rows);
  syncMonthlyBulkToggles();
  refreshIcons();
}

function renderMonthlyRow(row) {
  const progress = monthlyStatusProgress(row);
  const monthLabel = monthlyMonthLabel(row.month);
  const stageLabel = progress.done
    ? '<span class="monthly-stage-badge complete">Concluído</span>'
    : progress.doneCount
      ? `<span class="monthly-stage-badge partial">${progress.doneCount} de ${progress.total}</span>`
      : '<span class="monthly-stage-empty">—</span>';
  return `
    <tr class="monthly-data-row" data-month-row="${escapeAttr(row.id)}">
      <td>
        <label class="monthly-competency-control">
          <span>${escapeHtml(monthLabel)}</span>
          <input type="month" required value="${escapeAttr(row.month || "")}" data-month-field="month" aria-label="Competência ${escapeAttr(monthLabel)}" aria-invalid="${!isValidMonthlyCompetence(row.month)}" />
        </label>
      </td>
      ${MONTHLY_BOOLEAN_FIELDS.map((field) => `
        <td>
          <input class="monthly-stage-checkbox" type="checkbox" ${row[field] ? "checked" : ""} data-month-field="${field}" aria-label="${escapeAttr(monthlyFieldLabels()[field])} em ${escapeAttr(monthLabel)}" />
        </td>
      `).join("")}
      <td><input class="monthly-note-field" type="text" value="${escapeAttr(row.notes || "")}" data-month-field="notes" placeholder="Adicionar nota" aria-label="Observação de ${escapeAttr(monthLabel)}" /></td>
      <td>${stageLabel}</td>
    </tr>
  `;
}

function monthlyMonthLabel(value) {
  if (!isValidMonthlyCompetence(value)) return "Selecionar mês";
  return monthName(value.slice(5, 7));
}

function monthlyShortMonthYear(value) {
  if (!isValidMonthlyCompetence(value)) return "";
  return `${monthName(value.slice(5, 7)).slice(0, 3).toLocaleLowerCase("pt-BR")}/${value.slice(0, 4)}`;
}

function renderMonthlyRangeSummary(rows = []) {
  if (!el.monthlyRangeSummary) return;
  const datedRows = rows.filter((row) => isValidMonthlyCompetence(row.month));
  if (!rows.length) {
    el.monthlyRangeSummary.textContent = "Nenhuma competência cadastrada";
    return;
  }
  const period = datedRows.length
    ? `${monthlyShortMonthYear(datedRows[0].month)} a ${monthlyShortMonthYear(datedRows.at(-1).month)}`
    : "período ainda não definido";
  el.monthlyRangeSummary.textContent = `${rows.length} ${rows.length === 1 ? "competência" : "competências"} · ${period} · clique nas etapas para marcar`;
}

function setAllMonthlyField(field, checked) {
  if (!activeClient || !MONTHLY_BOOLEAN_FIELDS.includes(field)) return;
  (activeClient.monthly || []).forEach((row) => {
    row[field] = Boolean(checked);
  });
  renderMonthlyTable();
}

function toggleAllMonthlyField(field) {
  if (!activeClient || !MONTHLY_BOOLEAN_FIELDS.includes(field)) return;
  const rows = activeClient.monthly || [];
  const allChecked = rows.length > 0 && rows.every((row) => row[field]);
  setAllMonthlyField(field, !allChecked);
}

function syncMonthlyBulkToggles() {
  const rows = activeClient?.monthly || [];
  const labels = monthlyFieldLabels();
  document.querySelectorAll("[data-month-summary-toggle], [data-month-toggle-all]").forEach((button) => {
    const field = button.dataset.monthSummaryToggle || button.dataset.monthToggleAll;
    const checkedCount = rows.filter((row) => row[field]).length;
    const allChecked = rows.length > 0 && checkedCount === rows.length;
    const partiallyChecked = checkedCount > 0 && checkedCount < rows.length;
    button.disabled = rows.length === 0;
    button.classList.toggle("complete", allChecked);
    button.classList.toggle("partial", partiallyChecked);
    button.setAttribute("aria-pressed", String(allChecked));
    button.setAttribute("aria-label", `${allChecked ? "Desmarcar" : "Marcar"} ${labels[field] || "etapa"} em todos os meses`);
    button.title = `${allChecked ? "Desmarcar" : "Marcar"} todos os meses`;
  });
}

function renderMonthlyProgressList(sourceRows = null) {
  if (!el.monthlyProgressList || !activeClient) return;
  const rows = sourceRows || [...(activeClient.monthly || [])].sort((a, b) => a.month.localeCompare(b.month));
  const labels = monthlyFieldLabels();
  el.monthlyProgressList.innerHTML = MONTHLY_BOOLEAN_FIELDS.map((field) => {
    const completed = rows.filter((row) => row[field]).length;
    const percent = rows.length ? Math.round((completed / rows.length) * 100) : 0;
    return `
      <button class="monthly-summary-card" type="button" data-month-summary-toggle="${field}" title="Marcar ou desmarcar ${escapeAttr(labels[field])} em todas as competências">
        <span>${escapeHtml(labels[field])}</span>
        <strong>${completed}<small>/ ${rows.length}</small></strong>
        <i aria-hidden="true"><b style="width:${percent}%"></b></i>
      </button>
    `;
  }).join("");
  el.monthlyProgressList.querySelectorAll("[data-month-summary-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleAllMonthlyField(button.dataset.monthSummaryToggle);
    });
  });
}

function renderTasks() {
  if (!el.tasksList || !activeClient) return;
  const items = clientWorkItems(activeClient);
  const openItems = items.filter((item) => !item.done);
  const counts = {
    all: openItems.length,
    task: openItems.filter((item) => item.kind === "task").length,
    deadline: openItems.filter((item) => item.kind === "deadline").length,
    done: items.filter((item) => item.done).length,
  };

  el.clientTaskFilters?.querySelectorAll("[data-client-work-filter]").forEach((button) => {
    const filter = button.dataset.clientWorkFilter;
    const active = filter === activeClientWorkFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
    const count = button.querySelector("[data-client-work-count]");
    if (count) count.textContent = String(counts[filter] || 0);
  });

  const filtered = activeClientWorkFilter === "done"
    ? items.filter((item) => item.done)
    : openItems.filter((item) => activeClientWorkFilter === "all" || item.kind === activeClientWorkFilter);
  const groups = clientWorkGroups(filtered, activeClientWorkFilter === "done");
  el.tasksList.innerHTML = groups.length
    ? groups.map(renderClientWorkGroup).join("")
    : `<div class="client-task-empty"><i data-lucide="list-checks"></i><strong>Nenhum item nesta visualização</strong><span>Use os botões acima para cadastrar uma tarefa ou prazo.</span></div>`;
  if (el.deadlinesList) el.deadlinesList.innerHTML = "";

  renderClientTabCounts();
  bindClientWorkActions();
  refreshIcons();
}

function clientWorkItems(client = {}) {
  const tasks = (client.tasks || [])
    .filter((task) => task.visibility !== "admin" || currentUser.role === "admin")
    .map((task) => ({
      id: task.id,
      kind: "task",
      label: "Tarefa",
      title: task.title || "Tarefa sem descrição",
      description: task.description || "",
      followUpNotes: task.followUpNotes || "",
      ownerId: task.ownerId,
      date: task.dueDate || "",
      tag: normalizeTaskPriority(task.priority),
      status: localizeLabel(task.status || "Pendente"),
      recorrencia: task.recorrencia,
      proximaGerada: Boolean(task.proximaGerada),
      done: ["Concluída", "Concluído"].includes(localizeLabel(task.status || "Pendente")),
    }));
  const deadlines = (client.deadlines || []).map((deadline) => ({
    id: deadline.id,
    kind: "deadline",
    label: "Prazo",
    title: deadline.title || "Prazo sem descrição",
    description: deadline.description || deadline.notes || "",
    followUpNotes: "",
    ownerId: deadline.ownerId,
    date: deadline.date || "",
    tag: deadline.type === "Receita" ? "Receita Federal" : deadline.type || "Interno",
    status: localizeLabel(deadline.status || "Pendente"),
    done: isCompletedTaskStatus(deadline.status),
  }));
  return [...tasks, ...deadlines];
}

function clientWorkGroups(items, completedOnly = false) {
  const sortItems = (values) => [...values].sort((a, b) => (a.date || "9999-12-31").localeCompare(b.date || "9999-12-31") || a.title.localeCompare(b.title, "pt-BR"));
  if (completedOnly) {
    return items.length ? [{ key: "done", label: "Concluídos", items: sortItems(items) }] : [];
  }
  const today = localDateKey();
  const weekEndDate = new Date();
  weekEndDate.setDate(weekEndDate.getDate() + 7);
  const weekEnd = localDateKey(weekEndDate);
  return [
    { key: "overdue", label: "Atrasados", items: sortItems(items.filter((item) => item.date && item.date < today)) },
    { key: "soon", label: "Próximos 7 dias", items: sortItems(items.filter((item) => item.date && item.date >= today && item.date <= weekEnd)) },
    { key: "later", label: "Mais adiante", items: sortItems(items.filter((item) => item.date && item.date > weekEnd)) },
    { key: "no-date", label: "Sem data", items: sortItems(items.filter((item) => !item.date)) },
  ].filter((group) => group.items.length);
}

function renderClientWorkGroup(group) {
  return `
    <section class="client-task-group group-${group.key}">
      <header class="client-task-group-heading">
        <span>${escapeHtml(group.label)}</span>
        <b>${group.items.length}</b>
        <i aria-hidden="true"></i>
      </header>
      <div class="client-task-group-list">${group.items.map(renderClientWorkCard).join("")}</div>
    </section>
  `;
}

function renderClientWorkCard(item) {
  const overdue = !item.done && item.date && item.date < localDateKey();
  const normalizedTag = normalize(item.tag);
  const tagTone = item.kind === "deadline"
    ? (normalizedTag === "interno" ? "soft" : "strong")
    : normalizedTag.includes("urgent") ? "strong" : normalizedTag.includes("important") ? "soft" : "neutral";
  return `
    <article class="client-task-card ${overdue ? "overdue" : ""} ${item.done ? "done" : ""}" data-client-work-item="${escapeAttr(item.id)}" data-client-work-kind="${item.kind}">
      ${clientWorkDateBadge(item.date, overdue)}
      <div class="client-task-card-body">
        <div class="client-task-card-labels">
          <span class="client-task-kind">${escapeHtml(item.label)}</span>
          <span class="client-task-tag tone-${tagTone}">${escapeHtml(item.tag)}</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        ${item.description ? `<p>${escapeHtml(item.description)}</p>` : ""}
        <div class="client-task-card-meta">
          <span class="client-task-owner"><i>${escapeHtml(userInitials(ownerName(item.ownerId)))}</i>${escapeHtml(ownerName(item.ownerId))}</span>
          <strong class="${overdue ? "overdue" : ""}">${escapeHtml(clientWorkDueText(item))}</strong>
          ${taskRecurrenceBadge(item.recorrencia)}
          ${item.followUpNotes ? `<span class="client-task-follow-up"><i data-lucide="message-square"></i>${escapeHtml(item.followUpNotes)}</span>` : ""}
        </div>
      </div>
      <div class="client-task-card-actions">
        <button class="client-task-complete" type="button" data-toggle-client-work="${escapeAttr(item.id)}" data-work-kind="${item.kind}">
          <i data-lucide="${item.done ? "rotate-ccw" : "check"}"></i>${item.done ? "Reabrir" : "Concluir"}
        </button>
        <button class="icon-button" type="button" data-edit-${item.kind}="${escapeAttr(item.id)}" aria-label="Editar ${escapeAttr(item.label.toLowerCase())}"><i data-lucide="pencil"></i></button>
        <button class="icon-button" type="button" data-remove-${item.kind}="${escapeAttr(item.id)}" aria-label="Remover ${escapeAttr(item.label.toLowerCase())}"><i data-lucide="trash-2"></i></button>
      </div>
    </article>
  `;
}

function clientWorkDateBadge(dateValue, overdue = false) {
  if (!dateValue) return `<span class="client-task-date-badge no-date"><strong>—</strong><small>S/ DATA</small></span>`;
  return `<span class="client-task-date-badge ${overdue ? "overdue" : ""}"><strong>${escapeHtml(dateValue.slice(8, 10))}</strong><small>${escapeHtml(monthName(dateValue.slice(5, 7)).slice(0, 3).toUpperCase())}</small></span>`;
}

function clientWorkDueText(item) {
  if (item.done) return "Concluído";
  if (!item.date) return "Sem data definida";
  const distance = taskDayDistance(item.date);
  if (distance < 0) {
    const days = Math.abs(distance);
    return `Atrasado há ${days} ${days === 1 ? "dia" : "dias"}`;
  }
  if (distance === 0) return "Vence hoje";
  if (distance === 1) return "Vence amanhã";
  return `Vence em ${distance} dias`;
}

function renderClientTabCounts() {
  if (!activeClient) return;
  const openWorkCount = clientWorkItems(activeClient).filter((item) => !item.done).length;
  const noteCount = (activeClient.notes || []).length;
  if (el.clientTasksTabCount) {
    el.clientTasksTabCount.textContent = String(openWorkCount);
    el.clientTasksTabCount.hidden = openWorkCount === 0;
  }
  if (el.clientNotesTabCount) {
    el.clientNotesTabCount.textContent = String(noteCount);
    el.clientNotesTabCount.hidden = noteCount === 0;
  }
}

function bindClientWorkActions() {
  el.tasksList.querySelectorAll("[data-edit-task]").forEach((button) => {
    button.addEventListener("click", () => openClientTaskDialog(button.dataset.editTask));
  });
  el.tasksList.querySelectorAll("[data-edit-deadline]").forEach((button) => {
    button.addEventListener("click", () => openClientDeadlineDialog(button.dataset.editDeadline));
  });
  el.tasksList.querySelectorAll("[data-toggle-client-work]").forEach((button) => {
    button.addEventListener("click", async () => {
      const isTask = button.dataset.workKind === "task";
      const records = isTask ? activeClient.tasks : activeClient.deadlines;
      const record = records.find((item) => item.id === button.dataset.toggleClientWork);
      if (!record) return;
      const isDone = ["Concluída", "Concluído"].includes(localizeLabel(record.status || "Pendente"));
      record.status = isDone ? "Pendente" : isTask ? "Concluída" : "Concluído";
      record.completedAt = isDone ? null : new Date().toISOString();
      record.updatedAt = new Date().toISOString();
      if (isTask && !isDone) {
        createNextRecurringTask(record, { client: activeClient, clientSource: "inss" });
      }
      renderTasks();
      await persistActiveClient();
    });
  });
  el.tasksList.querySelectorAll("[data-remove-task]").forEach((button) => {
    button.addEventListener("click", async () => {
      activeClient.tasks = activeClient.tasks.filter((task) => task.id !== button.dataset.removeTask);
      renderTasks();
      await persistActiveClient();
    });
  });
  el.tasksList.querySelectorAll("[data-remove-deadline]").forEach((button) => {
    button.addEventListener("click", async () => {
      activeClient.deadlines = activeClient.deadlines.filter((deadline) => deadline.id !== button.dataset.removeDeadline);
      renderTasks();
      await persistActiveClient();
    });
  });
}

function renderNewNotePinButton() {
  if (!el.newNotePinButton) return;
  el.newNotePinButton.classList.toggle("active", newClientNotePinned);
  el.newNotePinButton.setAttribute("aria-pressed", String(newClientNotePinned));
  el.newNotePinButton.setAttribute("aria-label", newClientNotePinned ? "Não fixar nova anotação" : "Fixar nova anotação");
  el.newNotePinButton.title = newClientNotePinned ? "Não fixar anotação" : "Fixar anotação";
}

function clientNoteDate(note) {
  const date = new Date(note.createdAt || 0);
  return Number.isNaN(date.getTime()) ? new Date(0) : date;
}

function clientNoteDayKey(note) {
  const date = clientNoteDate(note);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function clientNoteDayLabel(note) {
  const date = clientNoteDate(note);
  const month = date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "").toLowerCase();
  return {
    dayMonth: `${String(date.getDate()).padStart(2, "0")} ${month}`,
    year: String(date.getFullYear()),
  };
}

function clientNoteTime(note) {
  return clientNoteDate(note).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function clientNoteShortDate(note) {
  return clientNoteDate(note).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

function renderPinnedNoteCard(note) {
  return `
    <article class="client-pinned-note" data-note="${escapeAttr(note.id)}">
      <header>
        <span title="${escapeAttr(clientNoteAuthorTitle(note))}">${escapeHtml(clientNoteAuthorName(note))} · ${escapeHtml(clientNoteShortDate(note))}</span>
        <div class="client-note-card-actions">
          <button type="button" data-toggle-pin-note="${escapeAttr(note.id)}" aria-label="Desafixar anotação" title="Desafixar anotação"><i data-lucide="pin"></i></button>
          <button class="client-note-edit-action" type="button" data-edit-note="${escapeAttr(note.id)}" aria-label="Editar anotação" title="Editar anotação"><i data-lucide="pencil"></i></button>
          <button class="client-note-save-action" type="button" data-save-note="${escapeAttr(note.id)}" aria-label="Salvar anotação" title="Salvar anotação" hidden><i data-lucide="check"></i></button>
          <button class="client-note-remove-action" type="button" data-remove-note="${escapeAttr(note.id)}" aria-label="Remover anotação" title="Remover anotação"><i data-lucide="trash-2"></i></button>
        </div>
      </header>
      <p class="note-text">${escapeHtml(note.text || "")}</p>
      <textarea class="note-edit-field" data-note-field="text" rows="4" hidden>${escapeHtml(note.text || "")}</textarea>
    </article>
  `;
}

function renderHistoryNoteCard(note) {
  return `
    <article class="client-note-entry" data-note="${escapeAttr(note.id)}">
      <span class="client-note-avatar" title="${escapeAttr(clientNoteAuthorTitle(note))}">${escapeHtml(userInitials(clientNoteAuthorName(note)))}</span>
      <div class="client-note-entry-content">
        <header><strong title="${escapeAttr(clientNoteAuthorTitle(note))}">${escapeHtml(clientNoteAuthorName(note))}</strong><time>${escapeHtml(clientNoteTime(note))}${note.updatedAt ? " · editada" : ""}</time></header>
        <p class="note-text">${escapeHtml(note.text || "")}</p>
        <textarea class="note-edit-field" data-note-field="text" rows="3" hidden>${escapeHtml(note.text || "")}</textarea>
      </div>
      <div class="client-note-card-actions">
        <button type="button" data-toggle-pin-note="${escapeAttr(note.id)}" aria-label="Fixar anotação" title="Fixar anotação"><i data-lucide="pin"></i></button>
        <button class="client-note-edit-action" type="button" data-edit-note="${escapeAttr(note.id)}" aria-label="Editar anotação" title="Editar anotação"><i data-lucide="pencil"></i></button>
        <button class="client-note-save-action" type="button" data-save-note="${escapeAttr(note.id)}" aria-label="Salvar anotação" title="Salvar anotação" hidden><i data-lucide="check"></i></button>
        <button class="client-note-remove-action" type="button" data-remove-note="${escapeAttr(note.id)}" aria-label="Remover anotação" title="Remover anotação"><i data-lucide="trash-2"></i></button>
      </div>
    </article>
  `;
}

function renderNotes() {
  const notes = [...(activeClient.notes || [])].sort((a, b) => clientNoteDate(b) - clientNoteDate(a));
  const query = normalize(activeClientNoteSearch);
  const visibleNotes = query
    ? notes.filter((note) => normalize(`${note.text || ""} ${clientNoteAuthorName(note)}`).includes(query))
    : notes;
  const pinnedNotes = visibleNotes
    .filter((note) => note.pinned)
    .sort((a, b) => new Date(b.pinnedAt || b.createdAt) - new Date(a.pinnedAt || a.createdAt));
  const historyNotes = visibleNotes.filter((note) => !note.pinned);

  if (el.noteSearchInput && el.noteSearchInput.value !== activeClientNoteSearch) {
    el.noteSearchInput.value = activeClientNoteSearch;
  }
  if (el.notesHistoryCount) el.notesHistoryCount.textContent = String(visibleNotes.length);
  if (el.pinnedNotesSection) el.pinnedNotesSection.hidden = pinnedNotes.length === 0;
  if (el.pinnedNotesList) el.pinnedNotesList.innerHTML = pinnedNotes.map(renderPinnedNoteCard).join("");

  const dayGroups = new Map();
  historyNotes.forEach((note) => {
    const key = clientNoteDayKey(note);
    if (!dayGroups.has(key)) dayGroups.set(key, []);
    dayGroups.get(key).push(note);
  });

  el.notesList.innerHTML = dayGroups.size
    ? [...dayGroups.values()].map((group) => {
        const label = clientNoteDayLabel(group[0]);
        return `
          <section class="client-note-day-group">
            <div class="client-note-day-label"><strong>${escapeHtml(label.dayMonth)}</strong><small>${escapeHtml(label.year)}</small></div>
            <div class="client-note-day-list">${group.map(renderHistoryNoteCard).join("")}</div>
          </section>
        `;
      }).join("")
    : `<p class="client-notes-empty">${query ? "Nenhuma anotação encontrada." : pinnedNotes.length ? "As anotações fixadas aparecem acima." : "Nenhuma anotação registrada."}</p>`;

  bindClientNoteActions();
  renderClientTabCounts();
  refreshIcons();
}

function bindClientNoteActions() {
  document.querySelectorAll("[data-edit-note]").forEach((button) => {
    button.addEventListener("click", () => {
      const wrapper = button.closest("[data-note]");
      if (!wrapper) return;
      wrapper.classList.add("editing");
      wrapper.querySelector(".note-text").hidden = true;
      const field = wrapper.querySelector("[data-note-field]");
      field.hidden = false;
      button.hidden = true;
      wrapper.querySelector("[data-save-note]").hidden = false;
      field.focus();
    });
  });

  document.querySelectorAll("[data-save-note]").forEach((button) => {
    button.addEventListener("click", async () => {
      const wrapper = button.closest("[data-note]");
      const note = activeClient.notes.find((item) => item.id === wrapper?.dataset.note);
      const field = wrapper?.querySelector("[data-note-field]");
      if (!note || !field || !field.value.trim()) return;
      note.text = field.value.trim();
      note.updatedAt = new Date().toISOString();
      renderNotes();
      await persistActiveClient();
    });
  });

  document.querySelectorAll("[data-toggle-pin-note]").forEach((button) => {
    button.addEventListener("click", async () => {
      const note = activeClient.notes.find((item) => item.id === button.dataset.togglePinNote);
      if (!note) return;
      note.pinned = !note.pinned;
      note.pinnedAt = note.pinned ? new Date().toISOString() : null;
      renderNotes();
      await persistActiveClient();
    });
  });

  document.querySelectorAll("[data-remove-note]").forEach((button) => {
    button.addEventListener("click", async () => {
      activeClient.notes = activeClient.notes.filter((note) => note.id !== button.dataset.removeNote);
      renderNotes();
      await persistActiveClient();
    });
  });
}

function renderFinanceMessages() {
  const messages = Array.isArray(activeClient.financeMessages) ? activeClient.financeMessages : [];
  el.financeMessagesList.innerHTML = messages.length
    ? [...messages]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map(
          (message) => `
            <article class="client-finance-message" data-finance-message="${message.id}">
              <header>
                <div class="client-finance-message-author">
                  <span>${escapeHtml(userInitials(ownerName(message.userId)))}</span>
                  <strong>${escapeHtml(ownerName(message.userId))}</strong>
                  <time>${escapeHtml(formatDateTime(message.createdAt))}${message.updatedAt ? " · editada" : ""}</time>
                </div>
                <div class="client-finance-message-actions">
                  <button type="button" data-edit-finance-message="${message.id}" aria-label="Editar observação financeira" title="Editar"><i data-lucide="pencil"></i></button>
                  <button type="button" data-save-finance-message="${message.id}" hidden>Salvar</button>
                  <button type="button" data-remove-finance-message="${message.id}" aria-label="Remover observação financeira" title="Remover"><i data-lucide="trash-2"></i></button>
                </div>
              </header>
              <p class="note-text client-finance-message-text">${escapeHtml(message.text || "")}</p>
              <textarea class="note-edit-field" data-finance-message-field="text" hidden>${escapeHtml(message.text || "")}</textarea>
            </article>
          `
        )
        .join("")
    : `<p class="client-finance-empty-message">Nenhuma observação financeira registrada.</p>`;

  document.querySelectorAll("[data-edit-finance-message]").forEach((button) => {
    button.addEventListener("click", () => {
      const wrapper = button.closest("[data-finance-message]");
      wrapper.querySelector(".note-text").hidden = true;
      wrapper.querySelector("[data-finance-message-field]").hidden = false;
      button.hidden = true;
      wrapper.querySelector("[data-save-finance-message]").hidden = false;
    });
  });

  document.querySelectorAll("[data-save-finance-message]").forEach((button) => {
    button.addEventListener("click", async () => {
      const message = activeClient.financeMessages.find((item) => item.id === button.dataset.saveFinanceMessage);
      const box = document.querySelector(`[data-finance-message="${message.id}"] [data-finance-message-field="text"]`);
      message.text = box.value.trim();
      message.updatedAt = new Date().toISOString();
      renderFinanceMessages();
      await persistActiveClient();
    });
  });

  document.querySelectorAll("[data-remove-finance-message]").forEach((button) => {
    button.addEventListener("click", async () => {
      activeClient.financeMessages = activeClient.financeMessages.filter((message) => message.id !== button.dataset.removeFinanceMessage);
      renderFinanceMessages();
      await persistActiveClient();
    });
  });
  refreshIcons();
}

const CLIENT_HISTORY_CATEGORY_ORDER = ["status", "tasks", "notes", "manual", "finance", "monthly", "client"];

function clientHistoryCategory(entry = {}) {
  if (entry.type === "manual") return "manual";
  const details = Array.isArray(entry.details) ? entry.details : [];
  return clientHistoryTextCategory(details[0]) || clientHistoryTextCategory(entry.title) || "client";
}

function clientHistoryCategoryMeta(category) {
  return {
    status: { label: "Status" },
    tasks: { label: "Tarefas" },
    notes: { label: "Anotações" },
    manual: { label: "Manual" },
    finance: { label: "Financeiro" },
    monthly: { label: "Mensal" },
    client: { label: "Dados do cliente" },
  }[category] || { label: "Dados" };
}

function clientHistoryDescription(entry = {}) {
  const details = clientHistoryDetails(entry);
  if (!details.length) return entry.title || "Registro do histórico.";
  const description = details[0];
  if (entry.type !== "manual" && /^(Assinalou|Desmarcou|Marcou|Adicionou|Removeu|Atualizou|Alterou|Concluiu|Reabriu|Renomeou|Transferiu|Preencheu|Fixou|Desafixou) /.test(description)) {
    return `${ownerName(entry.userId)} ${description[0].toLocaleLowerCase("pt-BR")}${description.slice(1)}`;
  }
  return description;
}

function clientHistoryTextCategory(value = "") {
  const text = normalize(value);
  const field = text.match(/^(?:preencheu|alterou|removeu o valor de) [“"]([^”"]+)[”"]/)?.[1]
    || text.match(/^([^:\n]+):/)?.[1] || "";
  if (/^(honorarios|inss |forma de pagamento|parcelas|status financeiro|situacao do pagamento|comissao|quem indicou|observacoes financeiras)/.test(field)) return "finance";
  if (/^(nome|cliente$|telefone|cpf|tipo de documento|ddd|responsavel|pasta|titulo da obra|destinacao|tipo de obra|concreto|estado|data do fechamento|inicio da obra|fim da obra|area|origem)/.test(field)) return "client";
  if (/^(status do processo|status:|adicionou o status|removeu o status|atualizou status|status alterado)/.test(text)) return "status";
  if (/^(controle mensal|competencia |assinalou que |marcou (?:a etapa|a caixa)|desmarcou |adicionou a competencia|removeu a competencia|alterou a competencia|atualizou a observacao da competencia|adicionou uma observacao a competencia|removeu a observacao da competencia)/.test(text)) return "monthly";
  if (/^(tarefas?|prazos?|status de tarefa|acompanhamento de tarefa|proxima tarefa recorrente|(?:criou|removeu|concluiu|reabriu|renomeou|transferiu) (?:a tarefa|o prazo)|(?:alterou|atualizou|adicionou|removeu).*(?:da tarefa|do prazo|a tarefa|o prazo))/.test(text)) return "tasks";
  if (/^(anotacoes|anotacao|alterou o texto da anotacao|(?:adicionou|removeu|atualizou|fixou|desafixou) (?:uma |a )?anotacao)/.test(text)) return "notes";
  if (/^(observacoes financeiras|(?:adicionou|removeu|atualizou) (?:uma |a )?observacao financeira|financeiro|pagamento)/.test(text)) return "finance";
  return null;
}

function clientHistoryDetails(entry = {}) {
  const details = (Array.isArray(entry.details) ? entry.details : []).map((detail) => String(detail || "").trim()).filter(Boolean);
  if (entry.type === "manual") return details;
  return details.flatMap((detail, index) => {
    const marked = detail.match(/^Marcou a etapa “([^”]+)” como realizada · Competência (\d{2}\/\d{4})\.$/);
    if (marked) {
      const field = Object.keys(monthlyFieldLabels()).find((key) => monthlyFieldLabels()[key] === marked[1]);
      if (MONTHLY_BOOLEAN_FIELDS.includes(field)) return monthlyHistoryAction(field, true, marked[2]);
    }
    const status = detail.match(/^Status do processo: (.*?) → (.*?)\.$/);
    if (status) {
      const before = status[1] === "sem status" ? [] : status[1].split(", ");
      const after = status[2] === "sem status" ? [] : status[2].split(", ");
      const changes = [...after.filter((name) => !before.includes(name)).map((name) => `Adicionou o status “${name}”.`),
        ...before.filter((name) => !after.includes(name)).map((name) => `Removeu o status “${name}”.`)];
      return changes.length ? changes : [detail];
    }
    const legacy = detail.match(/^(Controle mensal|Tarefas|Prazos|Anotações|Documentos|Trabalhadores|Observações financeiras): (\d+) item\(ns\) (adicionado\(s\)|removido\(s\)|alterado\(s\)) \((.*)\)\.$/s);
    if (legacy) {
      const names = { "Controle mensal": ["competência", "competências"], Tarefas: ["tarefa", "tarefas"], Prazos: ["prazo", "prazos"], Anotações: ["anotação", "anotações"], Documentos: ["documento", "documentos"], Trabalhadores: ["mensagem dos trabalhadores", "mensagens dos trabalhadores"], "Observações financeiras": ["observação financeira", "observações financeiras"] };
      const verb = legacy[3] === "adicionado(s)" ? "Adicionou" : legacy[3] === "removido(s)" ? "Removeu" : "Atualizou";
      const subject = names[legacy[1]][Number(legacy[2]) === 1 ? 0 : 1];
      const value = legacy[1] === "Controle mensal" ? legacy[4].replace(/\b(\d{4})-(\d{2})\b/g, "$2/$1") : legacy[4];
      return [`${verb} ${legacy[2]} ${subject}: ${value}.`];
    }
    const scalar = detail.match(/^([^:\n]+): (.*?) → (.*?)\.$/s);
    if (scalar && ["client", "finance"].includes(clientHistoryTextCategory(detail))) return historyFieldChange(scalar[1], scalar[2], scalar[3]);
    if (index === 0 && ["Tarefa concluída", "Tarefa reaberta"].includes(entry.title) && !/^(Concluiu|Reabriu) /.test(detail)) {
      return `${entry.title === "Tarefa concluída" ? "Concluiu" : "Reabriu"} a tarefa “${detail}”.`;
    }
    return detail;
  });
}

function renderHistory() {
  const isAdmin = currentUser.role === "admin";
  el.historyAdminControls.hidden = !isAdmin;
  const history = Array.isArray(activeClient.history) ? activeClient.history : [];
  const sortedHistory = [...history].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const categoryCounts = sortedHistory.reduce((counts, entry) => {
    const category = clientHistoryCategory(entry);
    counts[category] = (counts[category] || 0) + 1;
    return counts;
  }, {});
  if (activeHistoryFilter !== "all" && !categoryCounts[activeHistoryFilter]) activeHistoryFilter = "all";

  const availableCategories = CLIENT_HISTORY_CATEGORY_ORDER.filter((category) => categoryCounts[category]);
  el.historyFilters.innerHTML = [
    `<button class="client-history-filter ${activeHistoryFilter === "all" ? "active" : ""}" type="button" data-history-filter="all" aria-pressed="${activeHistoryFilter === "all"}">Tudo <span>${sortedHistory.length}</span></button>`,
    ...availableCategories.map((category) => {
      const meta = clientHistoryCategoryMeta(category);
      return `<button class="client-history-filter category-${category} ${activeHistoryFilter === category ? "active" : ""}" type="button" data-history-filter="${category}" aria-pressed="${activeHistoryFilter === category}"><i></i>${escapeHtml(meta.label)} <span>${categoryCounts[category]}</span></button>`;
    }),
  ].join("");

  const filteredHistory = activeHistoryFilter === "all"
    ? sortedHistory
    : sortedHistory.filter((entry) => clientHistoryCategory(entry) === activeHistoryFilter);
  const visibleHistory = filteredHistory.slice(0, visibleHistoryCount);
  const remainingHistory = Math.max(0, filteredHistory.length - visibleHistory.length);
  const groupedHistory = visibleHistory.reduce((groups, entry) => {
    const dayKey = activityDayKey(entry.createdAt);
    if (!groups.has(dayKey)) groups.set(dayKey, []);
    groups.get(dayKey).push(entry);
    return groups;
  }, new Map());

  el.historyList.innerHTML = visibleHistory.length
    ? `${[...groupedHistory.entries()].map(([dayKey, entries]) => `
        <section class="client-history-day-group">
          <header class="client-history-day-heading">
            <strong>${escapeHtml(activityDayLabel(dayKey))}</strong>
            <span>${entries.length} ${entries.length === 1 ? "registro" : "registros"}</span>
          </header>
          <div class="client-history-day-rows">
            ${entries.map((entry) => {
              const category = clientHistoryCategory(entry);
              const meta = clientHistoryCategoryMeta(category);
              const owner = ownerName(entry.userId);
              const details = clientHistoryDetails(entry);
              return `
                <article class="client-history-row category-${category}" data-history="${escapeAttr(entry.id)}">
                  <time datetime="${escapeAttr(entry.createdAt || "")}">${escapeHtml(activityTimeLabel(entry.createdAt))}</time>
                  <span class="client-history-category"><i></i>${escapeHtml(meta.label)}</span>
                  <details class="client-history-content">
                    <summary class="client-history-toggle">
                      <p class="client-history-description">${escapeHtml(clientHistoryDescription(entry))}</p>
                      ${details.length > 1 ? `<span class="client-history-more">+${details.length - 1} ${entry.type === "manual" ? (details.length === 2 ? "detalhe" : "detalhes") : (details.length === 2 ? "alteração" : "alterações")}</span>` : ""}
                      <i data-lucide="chevron-down" aria-hidden="true"></i>
                    </summary>
                    <div class="client-history-details">
                      <p class="client-history-recorded">${escapeHtml(owner)} · ${escapeHtml(formatDateTime(entry.createdAt))}</p>
                      <ul>${(details.length ? details : [entry.title || "Registro do histórico."]).map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>
                      ${(entry.details || []).some((detail) => /item\(ns\) alterado\(s\)/.test(detail)) && entry.type !== "manual" ? '<p class="client-history-recorded">Este registro antigo não informa quais campos foram alterados.</p>' : ""}
                      ${entry.updatedAt ? `<p class="client-history-recorded">Registro editado em ${escapeHtml(formatDateTime(entry.updatedAt))}.</p>` : ""}
                    </div>
                  </details>
                  <span class="client-history-author">${escapeHtml(owner)}</span>
                  ${isAdmin ? `
                    <div class="client-history-row-actions">
                      <button class="client-history-edit-action" type="button" data-edit-history="${escapeAttr(entry.id)}" aria-label="Editar registro"><i data-lucide="pencil"></i></button>
                      <button type="button" data-remove-history="${escapeAttr(entry.id)}" aria-label="Remover registro"><i data-lucide="x"></i></button>
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `).join("")}
      ${remainingHistory ? `<button class="secondary-button client-history-load-more" type="button" data-load-more-history>Carregar anteriores (${remainingHistory})</button>` : ""}`
    : `<p class="client-history-empty">${history.length ? "Nenhum registro nesta categoria." : "Nenhum histórico registrado."}</p>`;

  el.historyFilters.querySelectorAll("[data-history-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeHistoryFilter = button.dataset.historyFilter;
      visibleHistoryCount = 20;
      renderHistory();
    });
  });

  el.historyList.querySelector("[data-load-more-history]")?.addEventListener("click", () => {
    visibleHistoryCount += 20;
    renderHistory();
  });

  el.historyList.querySelectorAll("[data-edit-history]").forEach((button) => {
    button.addEventListener("click", () => {
      if (currentUser.role !== "admin") return;
      openHistoryEditDialog(button.dataset.editHistory);
    });
  });

  el.historyList.querySelectorAll("[data-remove-history]").forEach((button) => {
    button.addEventListener("click", async () => {
      if (currentUser.role !== "admin") return;
      activeClient.history = activeClient.history.filter((entry) => entry.id !== button.dataset.removeHistory);
      renderHistory();
      await persistActiveClient();
    });
  });

  refreshIcons();
}

function renderDocuments() {
  activeClient.documents = Array.isArray(activeClient.documents) ? activeClient.documents : [];
  el.documentsList.innerHTML = activeClient.documents.length
    ? activeClient.documents
        .map(
          (doc) => `
            <div class="list-item doc-item" data-doc="${doc.id}">
              <label>Documento<input value="${escapeAttr(doc.name || "")}" data-doc-field="name" /></label>
              <label>Status<select data-doc-field="status">${documentStatusOptions(doc.status)}</select></label>
              <label>Caminho/link<input value="${escapeAttr(doc.path || "")}" data-doc-field="path" /></label>
              <button class="icon-button" type="button" data-remove-doc="${doc.id}" aria-label="Remover documento"><i data-lucide="trash-2"></i></button>
            </div>
          `
        )
        .join("")
    : `
      <div class="document-empty-state">
        <p class="empty-state">Nenhum documento cadastrado.</p>
        <button id="addDefaultDocumentsButton" class="secondary-button" type="button"><i data-lucide="list-plus"></i> Adicionar checklist padrão</button>
      </div>
    `;
  bindCollectionFields("doc", activeClient.documents, renderDocuments);
  document.getElementById("addDefaultDocumentsButton")?.addEventListener("click", () => {
    addDefaultDocuments();
    renderDocuments();
    renderOperationalChecklist();
  });
}

function addDefaultDocuments() {
  const existing = new Set((activeClient.documents || []).map((doc) => normalize(doc.name)));
  defaultDocumentNames().forEach((name) => {
    if (!existing.has(normalize(name))) {
      activeClient.documents.push({ id: id(), name, status: "Pendente", path: "" });
    }
  });
}

function defaultDocumentNames() {
  return [
    "Procuração e-CAC",
    "Documentos do cliente",
    "Alvará",
    "Habite-se",
    "CNO",
    "Matrícula",
    "Documentos da obra",
    "Comprovante de pagamento da guia",
    "CND",
    "Nota fiscal",
  ];
}

function bindCollectionFields(type, collection, rerender) {
  document.querySelectorAll(`[data-${type}]`).forEach((row) => {
    const item = collection.find((entry) => entry.id === row.dataset[type]);
    row.querySelectorAll(`[data-${type}-field]`).forEach((input) => {
      input.addEventListener("input", () => {
        item[input.dataset[`${type}Field`]] = input.value;
        if (type === "doc") renderOperationalChecklist();
      });
      input.addEventListener("change", () => {
        item[input.dataset[`${type}Field`]] = input.value;
        if (type === "doc") renderOperationalChecklist();
      });
    });
  });
  document.querySelectorAll(`[data-remove-${type}]`).forEach((button) => {
    button.addEventListener("click", () => {
      const idValue = button.dataset[`remove${capitalize(type)}`];
      const index = collection.findIndex((item) => item.id === idValue);
      if (index >= 0) collection.splice(index, 1);
      rerender();
      if (type === "doc") renderOperationalChecklist();
    });
  });
  refreshIcons();
}

function clientNoteAuthorName(note = {}) {
  if (note.author === "teresa") return "Teresa";
  if (note.author === "mayssa") return "Mayssa";
  return ownerName(note.userId);
}

function setNewNoteAuthorError(show) {
  el.newNoteAuthorError.hidden = !show;
  el.newNoteAuthor.setAttribute("aria-invalid", String(show));
}

function clientNoteAuthorTitle(note) {
  const author = clientNoteAuthorName(note);
  return `${author} · Registrada por ${ownerName(note.userId)}`;
}

async function addNote() {
  const text = el.newNoteText.value.trim();
  if (!text) return;
  const author = el.newNoteAuthor.value;
  if (!["mayssa", "teresa"].includes(author)) {
    setNewNoteAuthorError(true);
    el.newNoteAuthor.focus();
    return;
  }
  const now = new Date().toISOString();
  activeClient.notes.unshift({
    id: id(),
    text,
    userId: currentUser.id,
    author,
    pinned: newClientNotePinned,
    pinnedAt: newClientNotePinned ? now : null,
    createdAt: now,
    updatedAt: null,
  });
  el.newNoteText.value = "";
  el.newNoteAuthor.value = "";
  setNewNoteAuthorError(false);
  activeClientNoteSearch = "";
  if (el.noteSearchInput) el.noteSearchInput.value = "";
  newClientNotePinned = false;
  renderNewNotePinButton();
  renderNotes();
  await persistActiveClient();
}

async function addFinanceMessage() {
  const text = el.newFinanceMessageText.value.trim();
  if (!text) return;
  activeClient.financeMessages = Array.isArray(activeClient.financeMessages) ? activeClient.financeMessages : [];
  activeClient.financeMessages.unshift({
    id: id(),
    text,
    userId: currentUser.id,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  });
  el.newFinanceMessageText.value = "";
  renderFinanceMessages();
  await persistActiveClient();
}

async function addManualHistory() {
  if (currentUser.role !== "admin") return;
  const text = el.newHistoryText.value.trim();
  if (!text) return;
  addHistoryEntry(activeClient, "Registro manual", text.split("\n").map((line) => line.trim()).filter(Boolean), "manual");
  el.newHistoryText.value = "";
  activeHistoryFilter = "all";
  visibleHistoryCount = 20;
  renderHistory();
  await persistActiveClient();
}

function openHistoryEditDialog(historyId) {
  if (currentUser.role !== "admin") return;
  const entry = activeClient.history.find((item) => item.id === historyId);
  if (!entry) return;
  const details = Array.isArray(entry.details) ? entry.details : [];
  openSimpleDialog("Editar histórico", [
    { label: "Informação do histórico", name: "details", type: "textarea", value: details.join("\n"), rows: 7 },
  ], async (values) => {
    const detailsValue = values.details.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!detailsValue.length) {
      alert("Informe pelo menos uma linha do histórico.");
      return false;
    }

    entry.details = detailsValue;
    entry.updatedAt = new Date().toISOString();
    renderHistory();
    return persistActiveClient();
  });
}

function commitActiveClientToState() {
  if (!activeClient.clientName.trim()) {
    activeClient.clientName = activeClient.fullName || "Cliente sem nome";
  }
  const index = state.clients.findIndex((client) => client.id === activeClient.id);
  const previousClient = index >= 0 ? state.clients[index] : null;
  const changes = previousClient ? summarizeClientChanges(previousClient, activeClient) : [];
  activeClient.updatedAt = new Date().toISOString();

  if (previousClient && changes.length) {
    const grouped = new Map();
    changes.forEach((detail) => {
      const category = clientHistoryCategory({ type: "system", details: [detail] });
      if (!grouped.has(category)) grouped.set(category, []);
      grouped.get(category).push(detail);
    });
    grouped.forEach((details, category) => addHistoryEntry(activeClient, clientHistoryCategoryMeta(category).label, details, "system"));
    recordClientChangeActivities(previousClient, activeClient, changes);
  }

  if (index >= 0) {
    state.clients[index] = cloneData(activeClient);
  } else {
    addHistoryEntry(activeClient, "Card criado", ["Novo card incluído no administrativo."], "system");
    recordActivity("client", `Criou o cliente ${activeClient.clientName}.`, "Novo card incluído no fluxo de clientes ativos.", {
      clientId: activeClient.id,
      clientName: activeClient.clientName,
    });
    state.clients.unshift(cloneData(activeClient));
  }
  syncLinkedRegularizationFromInss(activeClient);
  return activeClient.id;
}

async function persistActiveClient(options = {}) {
  if (!activeClient) return false;
  const invalidCompetence = el.clientDialog.querySelector?.('[data-month-field="month"][data-month-edited="true"]:invalid');
  if (invalidCompetence) {
    switchTab("monthlyTab");
    invalidCompetence.reportValidity();
    return false;
  }
  const draft = activeClient;
  if (clientSaveInFlight) {
    const saved = await clientSaveInFlight;
    return saved && activeClient === draft && el.clientDialog.open
      ? persistActiveClient(options)
      : saved;
  }
  const closeDialog = Boolean(options.closeDialog);
  let finishSave;
  let succeeded = false;
  clientSaveInFlight = new Promise((resolve) => { finishSave = resolve; });
  el.saveClientButton.disabled = true;
  try {
    const clientId = commitActiveClientToState();
    const submittedDraft = JSON.stringify(draft);
    saveState();
    await flushCloudState();

    const draftUnchanged = activeClient === draft && JSON.stringify(draft) === submittedDraft;
    if (draftUnchanged) {
      const savedClient = state.clients.find((client) => client.id === clientId);
      if (savedClient) activeClient = cloneData(savedClient);
      if (!closeDialog) {
        renderActiveStatuses();
        renderStatusPicker();
        renderNotes();
        renderFinanceMessages();
        renderHistory();
        refreshIcons();
      }
    }
    if (el.clientDialog.open) {
      clientViewNeedsRender = true;
      if (closeDialog && draftUnchanged) el.clientDialog.close();
    } else {
      clientViewNeedsRender = false;
      renderAll();
    }
    succeeded = true;
    return true;
  } catch (error) {
    console.error(error);
    showSyncError(error);
    return false;
  } finally {
    clientSaveInFlight = null;
    el.saveClientButton.disabled = false;
    finishSave(succeeded);
  }
}

function saveActiveClient() {
  return persistActiveClient({ closeDialog: true });
}

function addHistoryEntry(client, title, details, type = "system") {
  client.history = Array.isArray(client.history) ? client.history : [];
  client.history.unshift({
    id: id(),
    title,
    details: Array.isArray(details) ? details : [details],
    userId: currentUser?.id || "",
    type,
    createdAt: new Date().toISOString(),
    updatedAt: null,
  });
}

function recordClientChangeActivities(previousClient, nextClient, changes) {
  const context = { clientId: nextClient.id, clientName: nextClient.clientName || "Cliente sem nome" };
  const addedNotes = addedCollectionItems(previousClient.notes, nextClient.notes);
  const addedTasks = addedCollectionItems(previousClient.tasks, nextClient.tasks);
  const changedTasks = changedCollectionItems(previousClient.tasks, nextClient.tasks);
  const addedDeadlines = addedCollectionItems(previousClient.deadlines, nextClient.deadlines);
  const changedDeadlines = changedCollectionItems(previousClient.deadlines, nextClient.deadlines);
  const addedMonthly = addedCollectionItems(previousClient.monthly, nextClient.monthly);
  const changedMonthly = changedCollectionItems(previousClient.monthly, nextClient.monthly);
  const addedHistory = addedCollectionItems(previousClient.history, nextClient.history).filter((entry) => entry.type === "manual");
  const addedFinanceMessages = addedCollectionItems(previousClient.financeMessages, nextClient.financeMessages);
  const previousStatuses = new Set(previousClient.statusIds || []);
  const nextStatuses = new Set(nextClient.statusIds || []);

  addedNotes.forEach((note) => {
    const author = note.author ? ` de ${clientNoteAuthorName(note)}` : "";
    recordActivity("note", `Adicionou anotação${author} em ${context.clientName}.`, truncateHistoryValue(note.text || "Anotação sem texto", 120), context);
  });
  addedTasks.forEach((task) => {
    recordActivity("task", `Criou tarefa em ${context.clientName}.`, task.title || "Tarefa sem título", taskActivityOptions(task, context));
  });
  changedTasks.forEach((task) => {
    recordActivity("task", `Atualizou tarefa em ${context.clientName}.`, task.title || "Tarefa sem título", taskActivityOptions(task, context));
  });
  addedDeadlines.forEach((deadline) => {
    recordActivity("deadline", `Criou prazo em ${context.clientName}.`, `${deadline.title || "Prazo sem título"}${deadline.date ? ` | ${formatDate(deadline.date)}` : ""}`, deadlineActivityOptions(deadline, context));
  });
  changedDeadlines.forEach((deadline) => {
    recordActivity("deadline", `Atualizou prazo em ${context.clientName}.`, `${deadline.title || "Prazo sem título"}${deadline.date ? ` | ${formatDate(deadline.date)}` : ""}`, deadlineActivityOptions(deadline, context));
  });
  recordMonthlyActivity(addedMonthly, context);
  const previousMonthlyById = new Map((previousClient.monthly || []).map((row) => [row.id, row]));
  recordMonthlyActivity(changedMonthly, context, previousMonthlyById);
  addedHistory.forEach((entry) => {
    recordActivity("history", `Registrou histórico em ${context.clientName}.`, truncateHistoryValue((entry.details || []).join(" "), 120), context);
  });
  addedFinanceMessages.forEach((message) => {
    recordActivity("finance", `Adicionou observação financeira em ${context.clientName}.`, truncateHistoryValue(message.text || "Observação sem texto", 120), context);
  });
  const addedStatusNames = [...nextStatuses]
    .filter((statusId) => !previousStatuses.has(statusId))
    .map(statusName);
  const removedStatusNames = [...previousStatuses]
    .filter((statusId) => !nextStatuses.has(statusId))
    .map(statusName);
  if (addedStatusNames.length || removedStatusNames.length) {
    const statusDetails = [
      addedStatusNames.length ? `Adicionados: ${addedStatusNames.join(", ")}.` : "",
      removedStatusNames.length ? `Removidos: ${removedStatusNames.join(", ")}.` : "",
    ].filter(Boolean).join("\n");
    recordActivity("status", `Atualizou status em ${context.clientName}.`, statusDetails, {
      ...context,
      importanceReason: criticalStatusImportanceReason(addedStatusNames.join(" ")),
    });
  }

  const hasSpecificActivity =
    addedNotes.length ||
    addedTasks.length ||
    changedTasks.length ||
    addedDeadlines.length ||
    changedDeadlines.length ||
    addedMonthly.length ||
    changedMonthly.length ||
    addedHistory.length ||
    addedFinanceMessages.length ||
    !sameIds(previousClient.statusIds, nextClient.statusIds);
  if (!hasSpecificActivity && changes.length) {
    const type = changes.some((change) => /Honor|INSS|redução|pagamento|financeiro|Comiss/i.test(change)) ? "finance" : "client";
    recordActivity(type, `Atualizou ${context.clientName}.`, changes.slice(0, 5).join("\n"), context);
  }
}

function addedCollectionItems(previousItems = [], nextItems = []) {
  const previousIds = new Set((previousItems || []).map((item) => item.id));
  return (nextItems || []).filter((item) => !previousIds.has(item.id));
}

function changedCollectionItems(previousItems = [], nextItems = []) {
  const previousById = new Map((previousItems || []).map((item) => [item.id, item]));
  return (nextItems || []).filter((item) => previousById.has(item.id) && JSON.stringify(previousById.get(item.id)) !== JSON.stringify(item));
}

function sameIds(first = [], second = []) {
  return [...(first || [])].sort().join("|") === [...(second || [])].sort().join("|");
}

function statusName(statusId) {
  return state.statuses.find((status) => status.id === statusId)?.name || "Status";
}

function monthlyFieldLabels() {
  return {
    month: "Competência",
    receiptSent: "Recibo enviado",
    receiptSigned: "Recibo assinado",
    remunerationSent: "Remuneração enviada",
    guideIssued: "Guia emitida",
    guideSent: "Guia enviada",
    guidePaid: "Guia paga",
    notes: "Obs.",
  };
}

function recordMonthlyActivity(rows, context, previousById = null) {
  if (!rows.length) return;
  const action = previousById ? "Atualizou" : "Criou";
  const subject = rows.length === 1 ? "controle mensal" : "controles mensais";
  const detail = rows.map((row) => monthlyActivityDetail(row, previousById?.get(row.id))).join("\n");
  recordActivity("monthly", `${action} ${subject} em ${context.clientName}.`, detail, {
    ...context,
    changeCount: rows.length,
  });
}

function monthlyActivityDetail(row = {}, previousRow = null) {
  const labels = monthlyFieldLabels();
  const monthLabel = row.month ? `Competência ${row.month}` : "Competência sem data";
  if (!previousRow) {
    const marked = MONTHLY_BOOLEAN_FIELDS
      .filter((field) => row[field])
      .map((field) => labels[field]);
    return [monthLabel, marked.length ? `Marcado: ${marked.join(", ")}.` : "Nenhuma coluna marcada."].join("\n");
  }

  const fields = ["month", "receiptSent", "receiptSigned", "remunerationSent", "guideIssued", "guideSent", "guidePaid", "notes"];
  const changes = fields
    .filter((field) => monthlyFieldValue(previousRow[field], field) !== monthlyFieldValue(row[field], field))
    .map((field) => `${labels[field]}: ${monthlyFieldValue(previousRow[field], field)} → ${monthlyFieldValue(row[field], field)}.`);
  return changes.length ? [monthLabel, ...changes].join("\n") : monthLabel;
}

function monthlyFieldValue(value, field) {
  if (MONTHLY_BOOLEAN_FIELDS.includes(field)) {
    return value ? "marcado" : "desmarcado";
  }
  if (field === "month") return value || "sem competência";
  return value ? truncateHistoryValue(value, 80) : "vazio";
}

function summarizeClientChanges(previousClient, nextClient) {
  const changes = [];
  const fieldLabels = {
    clientName: "Nome do cliente",
    fullName: "Nome completo",
    documentType: "Tipo de documento",
    cpf: "CPF/CNPJ",
    phone: "Telefone do cliente",
    whatsappDdd: "DDD do WhatsApp",
    infoOwner: "Responsável por informações",
    internalOwner: "Responsável interno",
    folderPath: "Pasta no OneDrive",
    workTitle: "Título da obra",
    cno: "CNO",
    workResponsible: "Responsável da obra",
    workResponsiblePhone: "Telefone do responsável da obra",
    destination: "Destinação",
    workType: "Tipo de obra",
    concrete: "Concreto usinado",
    state: "Estado",
    contractClosedDate: "Data do fechamento (pagamento)",
    startDate: "Início da obra",
    endDate: "Fim da obra",
    area: "Área",
    feeValue: "Honorários",
    inssOriginalValue: "INSS sem redução",
    inssReducedValue: "INSS com redução",
    paymentMethod: "Forma de pagamento",
    installments: "Parcelas",
    financeStatus: "Situação do pagamento",
    financePaidInstallments: "Parcelas pagas",
    clientOrigin: "Origem",
    hasReferralCommission: "Comissão de indicação",
    referralCommission: "Comissão de indicação",
    referrer: "Quem indicou",
    commissionPaid: "Comissão paga",
    financeNotes: "Observações financeiras",
  };

  Object.entries(fieldLabels).forEach(([field, label]) => {
    const before = historyFieldValue(previousClient[field], field, true);
    const after = historyFieldValue(nextClient[field], field, true);
    if (before !== after) changes.push(historyFieldChange(label, before, after));
  });

  const previousStatuses = new Set(previousClient.statusIds || []);
  const nextStatuses = new Set(nextClient.statusIds || []);
  nextStatuses.forEach((statusId) => {
    if (!previousStatuses.has(statusId)) changes.push(`Adicionou o status “${statusName(statusId)}”.`);
  });
  previousStatuses.forEach((statusId) => {
    if (!nextStatuses.has(statusId)) changes.push(`Removeu o status “${statusName(statusId)}”.`);
  });

  collectionChangeSummary(changes, "Controle mensal", previousClient.monthly, nextClient.monthly, (item) => item.month || "mês sem competência");
  collectionChangeSummary(changes, "Tarefas", previousClient.tasks, nextClient.tasks, (item) => item.title || "tarefa sem título");
  collectionChangeSummary(changes, "Prazos", previousClient.deadlines, nextClient.deadlines, (item) => item.title || "prazo sem título");
  collectionChangeSummary(changes, "Anotações", previousClient.notes, nextClient.notes, (item) => item.text || "anotação sem texto");
  collectionChangeSummary(changes, "Trabalhadores", previousClient.workerMessages, nextClient.workerMessages, (item) => item.text || "mensagem sem texto");
  collectionChangeSummary(changes, "Observações financeiras", previousClient.financeMessages, nextClient.financeMessages, (item) => item.text || "observação financeira sem texto");
  collectionChangeSummary(changes, "Documentos", previousClient.documents, nextClient.documents, (item) => item.name || "documento sem nome");

  return changes;
}

function historyFieldChange(label, before, after) {
  if (before === "vazio") return `Preencheu “${label}” com “${after}”.`;
  if (after === "vazio") return `Removeu o valor de “${label}” (antes: “${before}”).`;
  return `Alterou “${label}” de “${before}” para “${after}”.`;
}

function historyCompetence(value) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(String(value || "")) ? `${value.slice(5)}/${value.slice(0, 4)}` : String(value || "sem competência");
}

function monthlyHistoryAction(field, checked, competence) {
  const statements = {
    receiptSent: "o recibo foi enviado",
    receiptSigned: "o recibo foi assinado",
    remunerationSent: "a remuneração foi enviada",
    guideIssued: "a guia foi emitida",
    guideSent: "a guia foi enviada",
    guidePaid: "a guia foi paga",
  };
  const context = ` · Competência ${historyCompetence(competence)}.`;
  return checked
    ? `Assinalou que ${statements[field]}${context}`
    : `Desmarcou “${monthlyFieldLabels()[field]}”, deixando essa etapa pendente${context}`;
}

function monthlyHistoryChanges(previous, next) {
  const label = historyCompetence(next.month || previous?.month);
  const changes = [];
  if (!previous) changes.push(`Adicionou a competência ${label} ao controle mensal.`);
  else if (previous.month !== next.month) changes.push(`Alterou a competência de ${historyCompetence(previous.month)} para ${label}.`);
  MONTHLY_BOOLEAN_FIELDS.forEach((field) => {
    if (Boolean(previous?.[field]) === Boolean(next[field])) return;
    changes.push(monthlyHistoryAction(field, Boolean(next[field]), label));
  });
  if (String(previous?.notes || "") !== String(next.notes || "")) {
    changes.push(!previous?.notes ? `Adicionou uma observação à competência ${label}: “${next.notes}”.`
      : !next.notes ? `Removeu a observação da competência ${label} (antes: “${previous.notes}”).`
        : `Atualizou a observação da competência ${label} de “${previous.notes}” para “${next.notes}”.`);
  }
  return changes;
}

function taskHistoryChanges(previous, next, kind = "tarefa") {
  const subject = `${kind === "prazo" ? "o prazo" : "a tarefa"} “${next.title || previous.title || "Sem título"}”`;
  const changes = [];
  const beforeStatus = localizeLabel(previous.status || "Pendente");
  const afterStatus = localizeLabel(next.status || "Pendente");
  if (beforeStatus !== afterStatus) {
    if (isCompletedTaskStatus(afterStatus) && !isCompletedTaskStatus(beforeStatus)) changes.push(`Concluiu ${subject}.`);
    else if (isCompletedTaskStatus(beforeStatus) && !isCompletedTaskStatus(afterStatus)) changes.push(`Reabriu ${subject}, deixando-${kind === "prazo" ? "o" : "a"} ${afterStatus === "Pendente" ? "pendente" : `em “${afterStatus}”`}.`);
    else changes.push(`Alterou a situação ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” de “${beforeStatus}” para “${afterStatus}”.`);
  }
  if (String(previous.title || "") !== String(next.title || "")) changes.push(`Renomeou ${kind === "prazo" ? "o prazo" : "a tarefa"} “${previous.title || "Sem título"}” para “${next.title || "Sem título"}”.`);
  const dateField = kind === "prazo" ? "date" : "dueDate";
  if (String(previous[dateField] || "") !== String(next[dateField] || "")) {
    changes.push(`Alterou a data ${kind === "prazo" ? "do prazo" : "de vencimento da tarefa"} “${next.title}” de ${previous[dateField] ? formatDate(previous[dateField]) : "sem data"} para ${next[dateField] ? formatDate(next[dateField]) : "sem data"}.`);
  }
  if (String(previous.ownerId || "") !== String(next.ownerId || "")) changes.push(`Transferiu ${subject} de ${ownerName(previous.ownerId)} para ${ownerName(next.ownerId)}.`);
  for (const [field, label, fallback] of [["priority", "prioridade", "Normal"], ["type", "tipo", ""], ["reminderDays", "antecedência do lembrete", ""]]) {
    const before = String(previous[field] ?? fallback);
    const after = String(next[field] ?? fallback);
    if (before !== after) changes.push(`Alterou ${label === "tipo" ? "o" : "a"} ${label} ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” de “${before || "não definido"}” para “${after || "não definido"}”.`);
  }
  for (const [field, label] of [["description", "descrição"], ["followUpNotes", "observação de acompanhamento"]]) {
    if (String(previous[field] || "") !== String(next[field] || "")) changes.push(`Atualizou a ${label} ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” de “${previous[field] || "não preenchida"}” para “${next[field] || "não preenchida"}”.`);
  }
  if (String(previous.startDate || "") !== String(next.startDate || "")) changes.push(`Alterou o início ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” de ${previous.startDate ? formatDate(previous.startDate) : "sem data"} para ${next.startDate ? formatDate(next.startDate) : "sem data"}.`);
  if (JSON.stringify(previous.recorrencia || null) !== JSON.stringify(next.recorrencia || null)) changes.push(`Alterou a repetição ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” de “${TASK_RECURRENCE.fullLabel(previous.recorrencia) || "Não repete"}” para “${TASK_RECURRENCE.fullLabel(next.recorrencia) || "Não repete"}”.`);
  if ((previous.visibility || "team") !== (next.visibility || "team")) changes.push(`Alterou a visibilidade ${kind === "prazo" ? "do prazo" : "da tarefa"} “${next.title}” para ${next.visibility === "admin" ? "somente administração" : "equipe"}.`);
  const beforeNotes = new Map((previous.annotations || []).map((note) => [note.id, note]));
  const afterNotes = new Map((next.annotations || []).map((note) => [note.id, note]));
  afterNotes.forEach((note, id) => {
    if (!beforeNotes.has(id)) changes.push(`Adicionou um acompanhamento à tarefa “${next.title}”: “${note.text || ""}”.`);
    else if (beforeNotes.get(id).text !== note.text) changes.push(`Atualizou um acompanhamento da tarefa “${next.title}”: ${historyFieldChange("Texto", beforeNotes.get(id).text || "vazio", note.text || "vazio")}`);
  });
  beforeNotes.forEach((note, id) => { if (!afterNotes.has(id)) changes.push(`Removeu um acompanhamento da tarefa “${next.title}”: “${note.text || ""}”.`); });
  return changes;
}

function historyFieldValue(value, field, full = false) {
  if (field === "internalOwner") return ownerName(value);
  if (field === "contractClosedDate" || field === "startDate" || field === "endDate") return value ? formatDate(value) : "vazio";
  if (value === undefined || value === null || value === "") return "vazio";
  return full ? String(value).trim() : truncateHistoryValue(String(value));
}

function statusNames(statusIds = []) {
  const names = state.statuses
    .filter((status) => statusIds.includes(status.id))
    .map((status) => status.name);
  return names.length ? names.join(", ") : "sem status";
}

function collectionChangeSummary(changes, label, previousItems = [], nextItems = [], getLabel) {
  const previous = Array.isArray(previousItems) ? previousItems : [];
  const next = Array.isArray(nextItems) ? nextItems : [];
  const previousById = new Map(previous.map((item) => [item.id, item]));
  const nextById = new Map(next.map((item) => [item.id, item]));
  const added = next.filter((item) => !previousById.has(item.id));
  const removed = previous.filter((item) => !nextById.has(item.id));
  const changed = next.filter((item) => previousById.has(item.id) && JSON.stringify(previousById.get(item.id)) !== JSON.stringify(item));

  if (label === "Controle mensal") {
    added.forEach((item) => changes.push(...monthlyHistoryChanges(null, item)));
    removed.forEach((item) => changes.push(`Removeu a competência ${historyCompetence(item.month)} do controle mensal.`));
    changed.forEach((item) => changes.push(...monthlyHistoryChanges(previousById.get(item.id), item)));
    return;
  }
  const subject = { Tarefas: "a tarefa", Prazos: "o prazo", Anotações: "a anotação", Documentos: "o documento", Trabalhadores: "a mensagem dos trabalhadores", "Observações financeiras": "a observação financeira", "Check-list": "a etapa" }[label] || "o registro";
  added.forEach((item) => {
    const author = label === "Anotações" && item.author ? ` de ${clientNoteAuthorName(item)}:` : "";
    changes.push(`Adicionou ${subject}${author} “${getLabel(item)}”.`);
  });
  removed.forEach((item) => changes.push(`Removeu ${subject} “${getLabel(item)}”.`));
  changed.forEach((item) => {
    const before = previousById.get(item.id);
    if (label === "Tarefas" || label === "Prazos") {
      changes.push(...taskHistoryChanges(before, item, label === "Prazos" ? "prazo" : "tarefa"));
      return;
    }
    const beforeContent = Object.fromEntries(Object.entries(before).filter(([key]) => !["updatedAt", "pinnedAt"].includes(key)));
    const afterContent = Object.fromEntries(Object.entries(item).filter(([key]) => !["updatedAt", "pinnedAt"].includes(key)));
    if (JSON.stringify(beforeContent) === JSON.stringify(afterContent)) return;
    if (label === "Anotações" && Boolean(before.pinned) !== Boolean(item.pinned)) changes.push(`${item.pinned ? "Fixou" : "Desafixou"} a anotação “${getLabel(item)}”.`);
    if (label === "Documentos") {
      for (const [field, name] of [["name", "nome"], ["status", "situação"], ["path", "caminho/link"]]) {
        if (String(before[field] || "") !== String(item[field] || "")) changes.push(`Alterou ${field === "status" ? "a" : "o"} ${name} do documento “${getLabel(item)}” de “${before[field] || "não informado"}” para “${item[field] || "não informado"}”.`);
      }
    } else if (String(before.text || "") !== String(item.text || "")) changes.push(label === "Anotações"
      ? `Alterou o texto da anotação de “${before.text || "não preenchido"}” para “${item.text || "não preenchido"}”.`
      : `Atualizou ${subject} de “${before.text || "não preenchido"}” para “${item.text || "não preenchido"}”.`);
    else if (label !== "Anotações" || Boolean(before.pinned) === Boolean(item.pinned)) changes.push(`Atualizou ${subject} “${getLabel(item)}”.`);
  });
}

function shortItemList(items, getLabel) {
  return items.slice(0, 3).map((item) => truncateHistoryValue(getLabel(item), 36)).join(", ") + (items.length > 3 ? "..." : "");
}

function truncateHistoryValue(value, maxLength = 80) {
  const clean = String(value).replace(/\s+/g, " ").trim();
  if (!clean) return "vazio";
  return clean.length > maxLength ? `${clean.slice(0, maxLength - 3)}...` : clean;
}

function deleteActiveClient() {
  if (!activeClient) return;
  const confirmed = confirm(`Excluir o card de ${activeClient.clientName || "cliente"}?`);
  if (!confirmed) return;
  recordActivity("client", `Removeu o cliente ${activeClient.clientName || "Cliente sem nome"}.`, "", {
    clientName: activeClient.clientName || "Cliente sem nome",
  });
  state.clients = state.clients.filter((client) => client.id !== activeClient.id);
  saveState();
  el.clientDialog.close();
  renderAll();
}

function renderStatusManager() {
  el.statusManager.innerHTML = state.statuses
    .map(
      (status) => `
        <div class="manager-item status-row" data-status-manager="${status.id}">
          <label>Nome<input value="${escapeAttr(status.name)}" data-status-manager-field="name" /></label>
          <label>Cor<input class="color-input" type="color" value="${status.color}" data-status-manager-field="color" /></label>
          <button class="danger-button" type="button" data-remove-global-status="${status.id}"><i data-lucide="trash-2"></i> Remover</button>
        </div>
      `
    )
    .join("");

  document.querySelectorAll("[data-status-manager]").forEach((row) => {
    const status = state.statuses.find((item) => item.id === row.dataset.statusManager);
    row.querySelectorAll("[data-status-manager-field]").forEach((input) => {
      input.addEventListener("input", () => {
        status[input.dataset.statusManagerField] = input.value;
        saveState();
        renderClients();
      });
    });
  });
  document.querySelectorAll("[data-remove-global-status]").forEach((button) => {
    button.addEventListener("click", () => {
      state.statuses = state.statuses.filter((status) => status.id !== button.dataset.removeGlobalStatus);
      state.clients.forEach((client) => {
        client.statusIds = (client.statusIds || []).filter((statusId) => statusId !== button.dataset.removeGlobalStatus);
      });
      saveState();
      renderAll();
    });
  });
  refreshIcons();
}

function legacyRenderUserManager() {
  if (currentUser.role !== "admin") {
    el.userManager.innerHTML = "";
    return;
  }

  el.userManager.innerHTML = state.users
    .map(
      (user) => `
        <div class="manager-item user-row" data-user-manager="${user.id}">
          <label>Nome<input value="${escapeAttr(user.name)}" data-user-manager-field="name" disabled /></label>
          <label>E-mail<input value="${escapeAttr(user.email)}" data-user-manager-field="email" disabled /></label>
          <label>Perfil<select data-user-manager-field="role" disabled>
            <option value="admin" ${user.role === "admin" ? "selected" : ""}>Administrador</option>
            <option value="user" ${user.role === "user" ? "selected" : ""}>Usuário</option>
          </select></label>
          <label>Senha<input type="text" value="Gerenciada no Firebase" data-user-manager-field="password" disabled /></label>
          <div class="inline-actions">
            <span class="locked-user-note">Usuário fixo</span>
          </div>
        </div>
      `
    )
    .join("");

  document.querySelectorAll("[data-user-manager]").forEach((row) => {
    const user = state.users.find((item) => item.id === row.dataset.userManager);
    row.querySelectorAll("[data-user-manager-field]").forEach((input) => {
      input.addEventListener("input", () => {
        user[input.dataset.userManagerField] = input.value;
        saveState();
        syncCurrentUser(user);
      });
      input.addEventListener("change", () => {
        user[input.dataset.userManagerField] = input.value;
        saveState();
        syncCurrentUser(user);
      });
    });
  });
  refreshIcons();
}

function renderUserManager() {
  if (currentUser.role !== "admin") {
    el.userManager.innerHTML = "";
    return;
  }

  const adminCount = activeTeamUsers().filter((user) => user.role === "admin").length;
  el.userManager.innerHTML = `
    <article class="user-access-notice">
      <i data-lucide="shield-check"></i>
      <div>
        <strong>Controle de acesso</strong>
        <p>As senhas são gerenciadas no Firebase. Usuários inativos permanecem no histórico, mas não têm acesso ao sistema.</p>
      </div>
      <span>${adminCount} administradora(s)</span>
    </article>
    <div class="user-access-grid">
      ${state.users.map(renderUserAccessCard).join("")}
    </div>
  `;

  el.userManager.querySelectorAll("[data-reset-user-password]").forEach((button) => {
    button.addEventListener("click", () => sendUserPasswordReset(button.dataset.resetUserPassword));
  });
  refreshIcons();
}

function renderUserAccessCard(user) {
  const stats = userAccessStats(user.id);
  const roleLabel = user.role === "admin" ? "Administradora" : "Usuária";
  const roleIcon = user.role === "admin" ? "crown" : "user-check";
  const lastAction = lastUserActivity(user.id);

  return `
    <article class="user-access-card">
      <header>
        <div class="user-avatar">${escapeHtml(userInitials(user.name || user.email))}</div>
        <div class="user-identity">
          <h3>${escapeHtml(user.name || "Usuário sem nome")}</h3>
          <p>${escapeHtml(user.email || "E-mail não informado")}</p>
        </div>
        <div class="user-badges">
          <span class="user-role-badge ${user.role === "admin" ? "admin" : "user"}"><i data-lucide="${roleIcon}"></i>${roleLabel}</span>
          <span class="user-status-badge">${user.enabled === false ? "Inativo" : "Ativo"}</span>
        </div>
      </header>

      <div class="user-stat-grid">
        <div>
          <span>Tarefas abertas</span>
          <strong>${stats.openTasks}</strong>
        </div>
        <div>
          <span>Prazos</span>
          <strong>${stats.deadlines}</strong>
        </div>
        <div>
          <span>Para hoje</span>
          <strong>${stats.todayItems}</strong>
        </div>
      </div>

      <div class="user-access-meta">
        <span><i data-lucide="history"></i>${escapeHtml(lastAction)}</span>
        <span><i data-lucide="key-round"></i>Senha pelo Firebase</span>
        <span><i data-lucide="lock"></i>Usuário fixo</span>
      </div>

      ${user.enabled === false ? "" : `<div class="user-access-actions">
        <button class="small-button" type="button" data-reset-user-password="${escapeAttr(user.email || "")}">
          <i data-lucide="mail"></i> Enviar redefinição de senha
        </button>
      </div>`}
    </article>
  `;
}

function renderWaitingTasks(items) {
  if (!items.length) return "";
  return renderTaskFocusPanel("Aguardando retorno", items, "waiting", "hourglass");
}

function userAccessStats(userId) {
  const items = taskCenterItems().filter((item) => item.ownerId === userId);
  return {
    openTasks: items.filter((item) => item.kind.includes("Tarefa") && item.urgency !== "done").length,
    deadlines: items.filter((item) => item.kind === "Prazo").length,
    todayItems: items.filter((item) => item.urgency === "today").length,
  };
}

function lastUserActivity(userId) {
  const activity = (state.activities || []).find((item) => item.actorId === userId);
  return activity?.createdAt ? `Última ação: ${formatDateTime(activity.createdAt)}` : "Última ação: sem registro";
}

function userInitials(value = "") {
  const parts = String(value).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "US";
  return parts.slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

async function sendUserPasswordReset(email) {
  if (!email) return;
  if (!firebaseAuth?.sendPasswordResetEmail) {
    alert("A redefinição de senha depende do Firebase ativo.");
    return;
  }
  const confirmed = confirm(`Enviar e-mail de redefinição de senha para ${email}?`);
  if (!confirmed) return;

  try {
    await firebaseAuth.sendPasswordResetEmail(email);
    alert("E-mail de redefinição enviado.");
  } catch (error) {
    console.error(error);
    alert("Não foi possível enviar a redefinição. Confira o usuário no Firebase Authentication.");
  }
}

function syncCurrentUser(user) {
  if (user.id !== currentUser.id) return;
  currentUser = user;
  updateCurrentUserDisplay();
  configureNavigationForRole();
  renderAccount();
}

function renderAccount() {
  if (!currentUser) return;

  el.accountName.value = currentUser.name || "";
  el.accountEmail.value = currentUser.email || "";
  el.accountRole.value = currentUser.role === "admin" ? "Administrador" : "Usuário";
}

async function changeOwnPassword() {
  const password = el.accountPassword.value.trim();
  const confirmation = el.accountPasswordConfirm.value.trim();
  el.accountMessage.textContent = "";

  if (password.length < 4) {
    el.accountMessage.textContent = "A senha precisa ter pelo menos 4 caracteres.";
    return;
  }

  if (password !== confirmation) {
    el.accountMessage.textContent = "As senhas não conferem.";
    return;
  }

  if (firebaseAuth?.currentUser) {
    try {
      await firebaseAuth.currentUser.updatePassword(password);
      el.accountPassword.value = "";
      el.accountPasswordConfirm.value = "";
      el.accountMessage.textContent = "Senha alterada no Firebase.";
    } catch (error) {
      console.error(error);
      el.accountMessage.textContent = "Nao foi possivel alterar a senha. Saia, entre novamente e tente outra vez.";
    }
    return;
  }

  const user = state.users.find((item) => item.id === currentUser.id);
  if (!user) return;

  user.password = password;
  currentUser = user;
  el.accountPassword.value = "";
  el.accountPasswordConfirm.value = "";
  el.accountMessage.textContent = "Senha alterada.";
  saveState();
}

function openStatusDialog() {
  openSimpleDialog("Criar status", [
    { label: "Nome", name: "name", type: "text", value: "" },
    { label: "Cor", name: "color", type: "color", value: "#009f7f" },
  ], (values) => {
    state.statuses.push({ id: id(), name: values.name || "Novo status", color: values.color || "#009f7f" });
    saveState();
    renderAll();
  });
}

function openUserDialog() {
  alert("O acesso dos usuários é gerenciado pela administração do sistema.");
}

function openClientTaskDialog(taskId = null) {
  const task = activeClient.tasks.find((item) => item.id === taskId) || null;
  const draft = task || emptyTask();
  openClientWorkEditor({
    kind: "task",
    title: task ? "Editar tarefa" : "Nova tarefa",
    icon: "list-checks",
    saveLabel: task ? "Salvar tarefa" : "Criar tarefa",
    footerNote: `Criada por ${ownerName(draft.createdBy || currentUser.id)}`,
    body: renderClientTaskEditorBody(draft, taskEditorStatusChoices(draft)),
    onSave: (values) => {
    if (!values.title) {
      alert("Informe o nome da tarefa.");
      return false;
    }
    const now = new Date().toISOString();
    const payload = {
      title: values.title,
      description: values.description || "",
      followUpNotes: values.followUpNotes || "",
      ownerId: values.ownerId || currentUser.id,
      dueDate: values.dueDate,
      priority: normalizeTaskPriority(values.priority),
      status: values.status || "Pendente",
      updatedAt: now,
    };

    if (task) {
      Object.assign(task, payload);
    } else {
      activeClient.tasks.push({
        ...draft,
        ...payload,
        createdBy: currentUser.id,
        createdAt: now,
      });
    }

    renderTasks();
    return persistActiveClient();
    },
  });
}

function openClientDeadlineDialog(deadlineId = null) {
  const deadline = activeClient.deadlines.find((item) => item.id === deadlineId) || null;
  const draft = deadline || emptyDeadline();
  openClientWorkEditor({
    kind: "deadline",
    title: deadline ? "Editar prazo" : "Novo prazo",
    icon: "timer",
    saveLabel: "Salvar prazo",
    footerNote: clientDeadlineFooterNote(draft.date),
    updateFooterOnDate: true,
    body: renderClientDeadlineEditorBody(draft, Boolean(deadline)),
    onSave: async (values) => {
    if (!values.title) {
      alert("Informe o nome do prazo.");
      return false;
    }

    const payload = {
      title: values.title,
      description: values.description || "",
      type: values.type || "Interno",
      date: values.date,
      ownerId: values.ownerId || currentUser.id,
      status: draft.status || "Pendente",
      reminderDays: values.reminderDays || "",
      updatedAt: new Date().toISOString(),
    };

    if (deadline) {
      Object.assign(deadline, payload);
    } else {
      activeClient.deadlines.push({
        ...draft,
        ...payload,
        createdBy: currentUser.id,
        createdAt: new Date().toISOString(),
      });
    }

    renderTasks();
    return persistActiveClient();
    },
  });
}

function openClientWorkEditor({ kind, title, icon, saveLabel, footerNote, body, onSave, updateFooterOnDate = false, subtitle = clientWorkEditorSubtitle(), className = "" }) {
  taskEditorValidation?.abort();
  el.simpleDialog.className = `simple-dialog client-work-editor client-${kind}-editor ${className}`.trim();
  el.simpleDialogTitle.innerHTML = `<span class="client-editor-title-icon"><i data-lucide="${icon}"></i></span><span>${escapeHtml(title)}</span>`;
  el.simpleDialogSubtitle.textContent = subtitle || "";
  el.simpleDialogSubtitle.hidden = !subtitle;
  el.simpleDialogBody.className = "client-editor-body";
  el.simpleDialogBody.innerHTML = body;
  el.simpleDialogFooterNote.textContent = footerNote || "";
  el.simpleDialogFooterNote.hidden = !footerNote;
  el.simpleDialogSave.textContent = saveLabel;
  el.simpleDialogSave.disabled = false;
  let saving = false;
  const refreshValidity = kind === "task" || kind === "center-task"
    ? bindTaskEditorValidation(el.simpleDialogBody, el.simpleDialogSave, "client-editor-field", () => saving)
    : () => { el.simpleDialogSave.disabled = false; return true; };
  el.simpleDialogSave.onclick = async () => {
    if (saving || !refreshValidity()) return;
    const values = {};
    el.simpleDialogBody.querySelectorAll("[data-client-editor-field]").forEach((input) => {
      values[input.dataset.clientEditorField] = input.value.trim();
    });
    saving = el.simpleDialogSave.disabled = true;
    try {
      const shouldClose = await onSave(values);
      if (shouldClose !== false) el.simpleDialog.close();
    } catch (error) {
      console.error(error);
      showSyncError(error);
    } finally {
      saving = false;
      refreshValidity();
    }
  };
  bindClientWorkEditorInteractions({ updateFooterOnDate });
  el.simpleDialog.showModal();
  el.simpleDialogBody.querySelector("[data-client-editor-field='title']")?.focus();
  refreshIcons();
}

function clientWorkEditorSubtitle() {
  const client = compactClientDisplayName(activeClient?.clientName) || "Cliente";
  const work = activeClient?.workTitle || "Obra principal";
  return `${client} · ${work}`;
}

function renderClientTaskEditorBody(draft, statusChoices) {
  return `
    <div class="client-editor-intro">
      <input class="client-editor-title-input" type="text" value="${escapeAttr(draft.title || "")}" placeholder="O que precisa ser feito?" aria-label="Tarefa" data-client-editor-field="title" />
      <textarea class="client-editor-description-input" rows="2" maxlength="1000" placeholder="Adicionar descrição, objetivo ou contexto" aria-label="Descrição da tarefa" data-client-editor-field="description">${escapeHtml(draft.description || "")}</textarea>
    </div>
    <div class="client-editor-settings">
      ${clientEditorSettingRow("user-round", "Responsável", clientEditorChoiceButtons("ownerId", activeTeamUsers().map((user) => ({ value: user.id, label: user.name, avatar: userInitials(user.name) })), draft.ownerId || currentUser.id, "owner"))}
      ${clientEditorDateRow("Prazo", "dueDate", draft.dueDate, true)}
      ${draft.startDate ? clientEditorSettingRow("calendar-days", "Início", `<strong>${escapeHtml(formatDate(draft.startDate))}</strong>`) : ""}
      ${clientEditorSettingRow("flag", "Prioridade", clientEditorChoiceButtons("priority", taskPriorityValues().map((value) => ({ value, label: value })), normalizeTaskPriority(draft.priority)))}
      ${clientEditorSettingRow("clock-3", "Status", clientEditorChoiceButtons("status", statusChoices, draft.status || "Pendente"))}
    </div>
    <button class="client-editor-notes-toggle" type="button" data-toggle-client-editor-notes aria-expanded="${Boolean(draft.followUpNotes)}">
      <i data-lucide="plus"></i> Anotação de acompanhamento
    </button>
    <div class="client-editor-notes" ${draft.followUpNotes ? "" : "hidden"}>
      <textarea rows="3" maxlength="1000" placeholder="Registre observações, atualizações ou próximos passos..." data-client-editor-field="followUpNotes">${escapeHtml(draft.followUpNotes || "")}</textarea>
    </div>
  `;
}

function renderClientDeadlineEditorBody(draft, editing = false) {
  const selectedType = draft.type || "Interno";
  const typeOptions = [
    { value: "Interno", label: "Interno", hint: "Rotina do escritório" },
    { value: "Receita", label: "Receita Federal", hint: "Prazo legal ou fiscal" },
    { value: "Cliente", label: "Cliente", hint: "Combinado com o cliente" },
  ];
  if (editing && !typeOptions.some((option) => option.value === selectedType)) {
    typeOptions.push({ value: selectedType, label: selectedType, hint: "Categoria atual" });
  }
  const reminder = String(draft.reminderDays ?? (editing ? "" : "3"));
  return `
    <div class="client-editor-intro">
      <input class="client-editor-title-input" type="text" value="${escapeAttr(draft.title || "")}" placeholder="Qual é o prazo?" aria-label="Prazo" data-client-editor-field="title" />
      <textarea class="client-editor-description-input" rows="2" maxlength="1000" placeholder="Adicionar descrição: o que precisa ser entregue e por quê" aria-label="Descrição do prazo" data-client-editor-field="description">${escapeHtml(draft.description || draft.notes || "")}</textarea>
    </div>
    <input type="hidden" value="${escapeAttr(selectedType)}" data-client-editor-field="type" />
    <div class="client-deadline-types" role="group" aria-label="Tipo de prazo">
      ${typeOptions.map((option) => `
        <button class="client-deadline-type ${option.value === selectedType ? "active" : ""}" type="button" data-editor-choice-field="type" data-editor-choice-value="${escapeAttr(option.value)}" aria-pressed="${option.value === selectedType}">
          <strong>${escapeHtml(option.label)}</strong><small>${escapeHtml(option.hint)}</small>
        </button>
      `).join("")}
    </div>
    <div class="client-editor-settings">
      ${clientEditorDateRow("Data", "date", draft.date || "")}
      ${clientEditorSettingRow("user-round", "Responsável", clientEditorChoiceButtons("ownerId", activeTeamUsers().map((user) => ({ value: user.id, label: user.name, avatar: userInitials(user.name) })), draft.ownerId || currentUser.id, "owner"))}
      ${clientEditorSettingRow("bell", "Lembrete", clientEditorChoiceButtons("reminderDays", [
        { value: "", label: "Sem lembrete" },
        { value: "1", label: "1 dia antes" },
        { value: "3", label: "3 dias antes" },
        { value: "7", label: "7 dias antes" },
      ], reminder))}
    </div>
  `;
}

function clientEditorSettingRow(icon, label, control, className = "", required = false) {
  return `
    <div class="client-editor-setting-row ${escapeAttr(className)}">
      <span class="client-editor-setting-label"><i data-lucide="${icon}"></i>${escapeHtml(label)}${required ? `<span class="task-required-mark" aria-hidden="true">*</span>` : ""}</span>
      <div class="client-editor-setting-control">${control}</div>
    </div>
  `;
}

function clientEditorDateRow(label, field, value, required = false) {
  return clientEditorSettingRow("calendar-days", label, `
    <div class="client-editor-date-control">
      <input type="date" aria-label="${escapeAttr(label)}" value="${escapeAttr(value)}" data-client-editor-field="${field}" data-client-editor-date ${required ? 'required aria-describedby="taskEditorDueError"' : ""} />
      <div class="client-editor-date-shortcuts">
        <button type="button" data-editor-date-offset="0">Hoje</button>
        <button type="button" data-editor-date-offset="1">Amanhã</button>
        <button type="button" data-editor-date-offset="7">+7 dias</button>
      </div>
    </div>
    ${required ? `<small id="taskEditorDueError" class="task-required-error" data-task-due-error hidden>Defina o prazo para criar a tarefa</small>` : ""}
  `, "", required);
}

function taskEditorCanSave(title, dueDate, frequency = "", weekdays = "") {
  return Boolean(title?.trim() && isValidTaskDueDate(dueDate)
    && (frequency !== "semanal" || weekdays.split(",").some((day) => /^[0-6]$/.test(day.trim()))));
}

function bindTaskEditorValidation(root, button, fieldAttribute, isSaving = () => false) {
  taskEditorValidation = new AbortController();
  const field = (name) => root.querySelector(`[data-${fieldAttribute}="${name}"]`);
  const date = field("dueDate");
  const error = root.querySelector("[data-task-due-error]");
  const update = () => {
    const valid = isValidTaskDueDate(date?.value);
    date?.setAttribute("aria-invalid", String(!valid));
    if (error) error.hidden = valid;
    const ready = taskEditorCanSave(field("title")?.value, date?.value, field("recurrenceFrequency")?.value, field("recurrenceWeekdays")?.value);
    button.disabled = !ready || isSaving();
    return ready;
  };
  for (const type of ["input", "change", "click"]) root.addEventListener(type, update, { signal: taskEditorValidation.signal });
  update();
  return update;
}

function clientEditorChoiceButtons(field, options, selectedValue, className = "") {
  const selected = String(selectedValue ?? "");
  return `
    <input type="hidden" value="${escapeAttr(selected)}" data-client-editor-field="${field}" />
    <div class="client-editor-choices ${className}" role="group" aria-label="${escapeAttr(field)}">
      ${options.map((option) => `
        <button class="client-editor-choice ${String(option.value) === selected ? "active" : ""}" type="button" data-editor-choice-field="${field}" data-editor-choice-value="${escapeAttr(option.value)}" aria-pressed="${String(option.value) === selected}">
          ${option.avatar ? `<i>${escapeHtml(option.avatar)}</i>` : ""}<span>${escapeHtml(option.label)}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function clientEditorMultiChoiceButtons(field, options, selectedValues = [], className = "") {
  const selected = new Set((Array.isArray(selectedValues) ? selectedValues : String(selectedValues || "").split(","))
    .map((value) => String(value).trim())
    .filter(Boolean));
  return `
    <input type="hidden" value="${escapeAttr([...selected].join(", "))}" data-client-editor-field="${field}" />
    <div class="client-editor-choices ${className}" role="group" aria-label="${escapeAttr(field)}">
      ${options.map((option) => {
        const active = selected.has(String(option.value));
        return `
          <button class="client-editor-choice ${active ? "active" : ""}" type="button" data-editor-choice-field="${field}" data-editor-choice-value="${escapeAttr(option.value)}" data-editor-choice-multiple="true" aria-pressed="${active}">
            ${option.avatar ? `<i>${escapeHtml(option.avatar)}</i>` : ""}<span>${escapeHtml(option.label)}</span>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function clientEditorSelectControl(field, options, selectedValue = "", className = "") {
  return `
    <select class="client-editor-select ${className}" data-client-editor-field="${field}">
      ${options.map((option) => `<option value="${escapeAttr(option.value)}" ${String(option.value) === String(selectedValue) ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}
    </select>
  `;
}

function bindClientWorkEditorInteractions({ updateFooterOnDate = false } = {}) {
  el.simpleDialogBody.querySelectorAll("[data-editor-choice-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = button.dataset.editorChoiceField;
      const input = el.simpleDialogBody.querySelector(`[data-client-editor-field="${field}"]`);
      const multiple = button.dataset.editorChoiceMultiple === "true";
      if (multiple) {
        button.classList.toggle("active");
        button.setAttribute("aria-pressed", String(button.classList.contains("active")));
        if (input) {
          input.value = [...el.simpleDialogBody.querySelectorAll(`[data-editor-choice-field="${field}"].active`)]
            .map((choice) => choice.dataset.editorChoiceValue || "")
            .filter(Boolean)
            .join(", ");
        }
        return;
      }
      if (input) input.value = button.dataset.editorChoiceValue || "";
      el.simpleDialogBody.querySelectorAll(`[data-editor-choice-field="${field}"]`).forEach((choice) => {
        const active = choice === button;
        choice.classList.toggle("active", active);
        choice.setAttribute("aria-pressed", String(active));
      });
    });
  });
  const dateInput = el.simpleDialogBody.querySelector("[data-client-editor-date]");
  el.simpleDialogBody.querySelectorAll("[data-editor-date-offset]").forEach((button) => {
    button.addEventListener("click", () => {
      const date = new Date();
      date.setDate(date.getDate() + Number(button.dataset.editorDateOffset || 0));
      if (dateInput) dateInput.value = localDateKey(date);
      if (updateFooterOnDate && el.simpleDialogFooterNote) {
        el.simpleDialogFooterNote.textContent = clientDeadlineFooterNote(dateInput?.value || "");
      }
    });
  });
  dateInput?.addEventListener("change", () => {
    if (updateFooterOnDate && el.simpleDialogFooterNote) {
      el.simpleDialogFooterNote.textContent = clientDeadlineFooterNote(dateInput.value);
    }
  });
  const notesToggle = el.simpleDialogBody.querySelector("[data-toggle-client-editor-notes]");
  notesToggle?.addEventListener("click", () => {
    const notes = el.simpleDialogBody.querySelector(".client-editor-notes");
    const expanded = Boolean(notes?.hidden);
    if (notes) notes.hidden = !expanded;
    notesToggle.setAttribute("aria-expanded", String(expanded));
    if (expanded) notes?.querySelector("textarea")?.focus();
  });
}

function bindTaskRecurrenceEditorInteractions() {
  const root = el.simpleDialogBody;
  if (!root.querySelector("[data-task-recurrence-details]")) return;

  const field = (name) => root.querySelector(`[data-client-editor-field="${name}"]`);
  const dueDateInput = field("dueDate");
  const frequencyInput = field("recurrenceFrequency");
  const weekdayInput = field("recurrenceWeekdays");
  const recurrenceDayInput = field("recurrenceDay");
  const monthInput = field("recurrenceMonth");
  const details = root.querySelector("[data-task-recurrence-details]");
  const summary = root.querySelector("[data-task-recurrence-summary] span");
  const endDateInput = field("recurrenceEndDate");

  const readValues = () => {
    const values = {};
    root.querySelectorAll("[data-client-editor-field]").forEach((input) => {
      values[input.dataset.clientEditorField] = String(input.value || "").trim();
    });
    return values;
  };

  const selectedBaseDate = () => {
    const value = dueDateInput?.value || localDateKey();
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime()) ? new Date() : date;
  };

  const selectDefaultWeekday = (weekday) => {
    if (weekdayInput) weekdayInput.value = String(weekday);
    root.querySelectorAll('[data-editor-choice-field="recurrenceWeekdays"]').forEach((button) => {
      const active = Number(button.dataset.editorChoiceValue) === weekday;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  const syncRuleDefaultsFromDueDate = () => {
    const date = selectedBaseDate();
    const day = String(date.getDate());
    if (recurrenceDayInput) recurrenceDayInput.value = day;
    root.querySelectorAll("[data-task-recurrence-day-input]").forEach((input) => {
      input.value = day;
    });
    if (monthInput) monthInput.value = String(date.getMonth());
    selectDefaultWeekday(TASK_RECURRENCE.weekdayIndex(date));
  };

  const update = () => {
    const values = readValues();
    const frequency = values.recurrenceFrequency || "";
    if (details) details.hidden = !frequency;
    root.querySelectorAll("[data-task-recurrence-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.taskRecurrencePanel !== frequency;
    });
    if (endDateInput) endDateInput.hidden = values.recurrenceEndMode !== "date";

    const recurrence = taskRecurrenceFromEditorValues(values);
    const hasWeeklyDay = frequency !== "semanal" || Boolean(recurrence?.diasSemana.length);
    if (summary) {
      summary.textContent = frequency === "semanal" && !hasWeeklyDay
        ? "Selecione pelo menos um dia da semana."
        : recurrence
          ? TASK_RECURRENCE.summary(recurrence, values.dueDate || localDateKey())
          : "";
    }
    refreshIcons();
  };

  root.querySelectorAll('[data-editor-choice-field^="recurrence"]').forEach((button) => {
    button.addEventListener("click", update);
  });
  root.querySelectorAll("[data-task-recurrence-day-input]").forEach((input) => {
    input.addEventListener("input", () => {
      const day = Math.min(31, Math.max(1, Number(input.value) || 1));
      if (recurrenceDayInput) recurrenceDayInput.value = String(day);
      root.querySelectorAll("[data-task-recurrence-day-input]").forEach((other) => {
        if (other !== input) other.value = String(day);
      });
      update();
    });
    input.addEventListener("change", () => {
      input.value = String(Math.min(31, Math.max(1, Number(input.value) || 1)));
      update();
    });
  });
  monthInput?.addEventListener("change", update);
  endDateInput?.addEventListener("change", update);
  dueDateInput?.addEventListener("change", () => {
    if (!frequencyInput?.value) syncRuleDefaultsFromDueDate();
    update();
  });
  root.querySelectorAll("[data-editor-date-offset]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!frequencyInput?.value) syncRuleDefaultsFromDueDate();
      update();
    });
  });

  if (!frequencyInput?.value) syncRuleDefaultsFromDueDate();
  update();
}

function clientDeadlineFooterNote(dateValue) {
  return dateValue ? `Data definida: ${formatDate(dateValue)}` : "Sem data definida";
}

function openQuickInternalTaskDialog() {
  const visibilityOptions = currentUser.role === "admin"
    ? [
        { value: "team", label: "Equipe" },
        { value: "admin", label: "Somente admin" },
      ]
    : [{ value: "team", label: "Equipe" }];

  openSimpleDialog("Tarefa rápida", [
    { label: "Tarefa", name: "title", type: "text", value: "" },
    { label: "Responsável", name: "ownerId", type: "select", value: currentUser.id, options: activeTeamUsers().map((user) => ({ value: user.id, label: user.name })) },
    { label: "Prazo", name: "dueDate", type: "date", required: true, value: localDateKey() },
    { label: "Prioridade", name: "priority", type: "select", value: "Normal", options: taskPriorityValues().map((value) => ({ value, label: value })) },
    { label: "Visibilidade", name: "visibility", type: "select", value: "team", options: visibilityOptions },
  ], (values) => {
    if (!values.title) {
      alert("Informe o nome da tarefa.");
      return false;
    }

    const now = new Date().toISOString();
    const newTask = {
      id: id(),
      title: values.title,
      description: "",
      ownerId: values.ownerId || currentUser.id,
      dueDate: values.dueDate,
      priority: normalizeTaskPriority(values.priority),
      status: "Pendente",
      visibility: currentUser.role === "admin" ? values.visibility || "team" : "team",
      createdBy: currentUser.id,
      createdAt: now,
      updatedAt: now,
    };
    state.internalTasks.unshift(newTask);
    recordActivity("task", `Criou tarefa interna: ${newTask.title}.`, "", taskActivityOptions(newTask, {
      internalTaskId: newTask.id,
      visibility: newTask.visibility,
    }));
    saveState();
    renderMetrics();
    renderClients();
    renderTaskCenter();
    renderUpdates();
    return true;
  });
}

function openInternalTaskDialog(taskId = null, options = {}) {
  const task = state.internalTasks.find((item) => item.id === taskId) || null;
  const draft = task || normalizeInternalTask({
    title: "",
    description: "",
    followUpNotes: "",
    ownerId: currentUser.id,
    dueDate: options.dueDate || localDateKey(),
    priority: "Normal",
    status: "Pendente",
    visibility: "team",
    createdBy: currentUser.id,
  });
  const visibilityOptions = currentUser.role === "admin"
    ? [
        { value: "team", label: "Equipe" },
        { value: "admin", label: "Somente admin" },
      ]
    : [{ value: "team", label: "Equipe" }];
  const clientOptions = linkedClientOptions().map((option, index) => ({
    ...option,
    label: index === 0 ? "Tarefa interna (sem cliente)" : option.label,
  }));
  const statusChoices = taskEditorStatusChoices(draft);

  openClientWorkEditor({
    kind: "center-task",
    title: task ? "Editar tarefa" : "Nova tarefa",
    icon: "list-checks",
    saveLabel: task ? "Salvar tarefa" : "Criar tarefa",
    footerNote: `Criada por ${ownerName(task?.createdBy || currentUser.id)}`,
    subtitle: "Organize a demanda e defina quem ficará responsável.",
    className: "task-center-editor task-center-task-editor",
    body: renderTaskCenterTaskEditorBody(draft, {
      includeClient: !task,
      clientOptions,
      visibilityOptions,
      statusChoices,
    }),
    onSave: (values) => {
    if (!values.title) {
      alert("Informe o nome da tarefa.");
      return false;
    }
    const recurrence = taskRecurrenceFromEditorValues(values);
    if (recurrence?.frequencia === "semanal" && !recurrence.diasSemana.length) {
      alert("Selecione pelo menos um dia da semana.");
      return false;
    }
    const dueDate = recurrence
      ? TASK_RECURRENCE.firstOccurrence(recurrence, values.dueDate)
      : values.dueDate;
    if (recurrence && !dueDate) {
      alert("Não há uma ocorrência antes da data de término informada.");
      return false;
    }

    const now = new Date().toISOString();
    const payload = {
      title: values.title,
      description: values.description || "",
      followUpNotes: values.followUpNotes || "",
      ownerId: values.ownerId || currentUser.id,
      dueDate,
      priority: normalizeTaskPriority(values.priority),
      status: values.status || "Pendente",
      visibility: currentUser.role === "admin" ? values.visibility || "team" : "team",
      recorrencia: recurrence,
      proximaGerada: task ? Boolean(task.proximaGerada) : false,
      updatedAt: now,
    };

    if (task) {
      Object.assign(task, payload);
      recordActivity("task", `Atualizou tarefa interna: ${task.title || "Tarefa sem título"}.`, task.description || "", taskActivityOptions(task, {
        internalTaskId: task.id,
        visibility: task.visibility,
      }));
    } else if (values.clientId) {
      const linked = findLinkedClientRecord(values.clientId);
      const client = linked?.record;
      if (!client) {
        alert("Cliente vinculado não encontrado.");
        return false;
      }
      const newTask = {
        id: id(),
        title: payload.title,
        description: payload.description,
        followUpNotes: payload.followUpNotes,
        ownerId: payload.ownerId,
        dueDate: payload.dueDate,
        priority: payload.priority,
        status: payload.status,
        visibility: payload.visibility,
        recorrencia: payload.recorrencia,
        proximaGerada: false,
        recurrenceParentId: "",
        createdBy: currentUser.id,
        createdAt: now,
        updatedAt: now,
        completedAt: null,
        annotations: [],
        history: [],
      };
      client.tasks = Array.isArray(client.tasks) ? client.tasks : [];
      client.tasks.push(newTask);
      client.updatedAt = now;
      addHistoryEntry(client, "Tarefa criada", [
        `${newTask.title || "Tarefa sem título"} vinculada pela central de tarefas.`,
        `Responsável: ${ownerName(newTask.ownerId)}.`,
        newTask.dueDate ? `Prazo: ${formatDate(newTask.dueDate)}.` : "Sem prazo informado.",
      ]);
      recordActivity("task", `Criou tarefa em ${client.clientName || "cliente"}.`, newTask.title || "Tarefa sem título", taskActivityOptions(newTask, {
        clientId: client.id,
        clientSource: linked.source,
        clientName: client.clientName,
      }));
    } else {
      const newTask = {
        id: id(),
        ...payload,
        recurrenceParentId: "",
        createdBy: currentUser.id,
        createdAt: now,
        completedAt: null,
        annotations: [],
        history: [],
      };
      state.internalTasks.unshift(newTask);
      recordActivity("task", `Criou tarefa interna: ${newTask.title}.`, newTask.description || "", taskActivityOptions(newTask, {
        internalTaskId: newTask.id,
        visibility: newTask.visibility,
      }));
    }

    saveState();
    renderMetrics();
    renderClients();
    renderTaskCenter();
    renderUpdates();
    return true;
    },
  });
  bindTaskRecurrenceEditorInteractions();
}

function openMeetingDialog(meetingId = null) {
  const meeting = state.meetings.find((item) => item.id === meetingId) || null;
  const draft = meeting || normalizeMeeting({
    title: "",
    description: "",
    clientId: "",
    clientSource: "inss",
    ownerId: currentUser.id,
    date: "",
    time: "09:00",
    endTime: "10:00",
    format: "Videochamada",
    participants: ownerName(currentUser.id),
    location: "",
    reminderMinutes: "30",
    createdBy: currentUser.id,
  });
  const clientOptions = linkedClientOptions().map((option, index) => ({
    ...option,
    label: index === 0 ? "Reunião interna (sem cliente)" : option.label,
  }));
  const selectedClient = draft.clientId ? linkedClientValue(draft.clientSource || "inss", draft.clientId) : "";

  openClientWorkEditor({
    kind: "center-meeting",
    title: meeting ? "Editar reunião" : "Nova reunião",
    icon: "users-round",
    saveLabel: meeting ? "Salvar reunião" : "Agendar reunião",
    footerNote: draft.date ? `Data definida: ${formatDate(draft.date)}` : "Escolha a data",
    updateFooterOnDate: true,
    subtitle: "Fica na agenda e na lista de tarefas do responsável",
    className: "task-center-editor task-center-meeting-editor",
    body: renderTaskCenterMeetingEditorBody(draft, clientOptions, selectedClient),
    onSave: (values) => {
    if (!values.title) {
      alert("Informe o título da reunião.");
      return false;
    }
    if (!values.date) {
      alert("Informe a data da reunião.");
      return false;
    }

    const payload = {
      title: values.title,
      description: values.description || "",
      clientId: parseLinkedClientValue(values.clientId).id || "",
      clientSource: parseLinkedClientValue(values.clientId).source || "inss",
      ownerId: values.ownerId || currentUser.id,
      date: values.date,
      time: values.time || "",
      endTime: values.endTime || "",
      format: values.format || "Videochamada",
      participants: values.participants || "",
      location: values.location || "",
      reminderMinutes: values.reminderMinutes || "",
      updatedAt: new Date().toISOString(),
    };

    if (meeting) {
      Object.assign(meeting, payload);
      recordActivity("meeting", `Atualizou reunião: ${meeting.title}.`, meeting.description || "", { ownerId: meeting.ownerId });
    } else {
      const newMeeting = {
        id: id(),
        ...payload,
        createdBy: currentUser.id,
        createdAt: new Date().toISOString(),
      };
      state.meetings.unshift(newMeeting);
      recordActivity("meeting", `Criou reunião: ${newMeeting.title}.`, newMeeting.description || "", { ownerId: newMeeting.ownerId });
    }

    saveState();
    renderTaskCenter();
    renderUpdates();
    return true;
    },
  });
  bindTaskCenterMeetingEditorInteractions();
}

function renderTaskCenterTaskEditorBody(draft, options = {}) {
  const ownerOptions = activeTeamUsers().map((user) => ({ value: user.id, label: user.name, avatar: userInitials(user.name) }));
  const clientRow = options.includeClient
    ? clientEditorSettingRow("building-2", "Cliente", clientEditorSelectControl("clientId", options.clientOptions || [], "", "task-center-client-select"))
    : "";
  const visibilityRow = currentUser.role === "admin"
    ? clientEditorSettingRow("eye", "Visibilidade", clientEditorChoiceButtons("visibility", options.visibilityOptions || [], draft.visibility || "team"))
    : `<input type="hidden" value="team" data-client-editor-field="visibility" />`;
  return `
    <div class="client-editor-intro task-center-editor-intro">
      <input class="client-editor-title-input" type="text" value="${escapeAttr(draft.title || "")}" placeholder="O que precisa ser feito?" aria-label="Tarefa" data-client-editor-field="title" />
      <textarea class="client-editor-description-input" rows="2" maxlength="1000" placeholder="Adicionar descrição, objetivo ou contexto" aria-label="Descrição da tarefa" data-client-editor-field="description">${escapeHtml(draft.description || "")}</textarea>
    </div>
    <div class="client-editor-settings">
      ${clientRow}
      ${clientEditorSettingRow("user-round", "Responsável", clientEditorChoiceButtons("ownerId", ownerOptions, draft.ownerId || currentUser.id, "owner"))}
      ${clientEditorDateRow("Prazo", "dueDate", draft.dueDate, true)}
      ${renderTaskRecurrenceEditor(draft)}
      ${clientEditorSettingRow("flag", "Prioridade", clientEditorChoiceButtons("priority", taskPriorityValues().map((value) => ({ value, label: value })), normalizeTaskPriority(draft.priority)))}
      ${clientEditorSettingRow("clock-3", "Status", clientEditorChoiceButtons("status", options.statusChoices || [], draft.status || "Pendente"))}
      ${visibilityRow}
    </div>
    <button class="client-editor-notes-toggle" type="button" data-toggle-client-editor-notes aria-expanded="${Boolean(draft.followUpNotes)}">
      <i data-lucide="plus"></i> Anotação de acompanhamento
    </button>
    <div class="client-editor-notes" ${draft.followUpNotes ? "" : "hidden"}>
      <textarea rows="3" maxlength="1000" placeholder="Registre observações, atualizações ou próximos passos..." data-client-editor-field="followUpNotes">${escapeHtml(draft.followUpNotes || "")}</textarea>
    </div>
  `;
}

function renderTaskRecurrenceEditor(draft = {}) {
  const recurrence = TASK_RECURRENCE.normalize(draft.recorrencia);
  const baseDate = draft.dueDate || localDateKey();
  const base = new Date(`${baseDate}T12:00:00`);
  const frequency = recurrence?.frequencia || "";
  const weekdays = recurrence?.diasSemana?.length
    ? recurrence.diasSemana
    : [TASK_RECURRENCE.weekdayIndex(base)];
  const day = recurrence?.dia || base.getDate();
  const month = recurrence?.mes ?? base.getMonth();
  const endMode = recurrence?.ate ? "date" : "never";
  const frequencyOptions = [
    { value: "", label: "Não repete" },
    { value: "diaria", label: "Todo dia" },
    { value: "semanal", label: "Toda semana" },
    { value: "mensal", label: "Todo mês" },
    { value: "anual", label: "Todo ano" },
  ];
  const weekdayOptions = TASK_RECURRENCE.WEEKDAYS.map((weekday, index) => ({
    value: String(index),
    label: weekday.short[0].toUpperCase() + weekday.short.slice(1),
  }));
  const monthOptions = TASK_RECURRENCE.MONTHS.map((label, index) => ({
    value: String(index),
    label: label[0].toUpperCase() + label.slice(1),
  }));

  return `
    ${clientEditorSettingRow("repeat-2", "Repetir", clientEditorChoiceButtons("recurrenceFrequency", frequencyOptions, frequency, "task-recurrence-main"), "task-recurrence-main-row")}
    <div class="task-recurrence-details" data-task-recurrence-details ${frequency ? "" : "hidden"}>
      <input type="hidden" value="${day}" data-client-editor-field="recurrenceDay" />
      <div data-task-recurrence-panel="diaria" ${frequency === "diaria" ? "" : "hidden"}>
        ${clientEditorSettingRow("calendar-range", "Frequência", clientEditorChoiceButtons("recurrenceDailyMode", [
          { value: "all", label: "Todos os dias" },
          { value: "business", label: "Só dias úteis" },
        ], recurrence?.soDiasUteis ? "business" : "all"), "task-recurrence-detail-row")}
      </div>
      <div data-task-recurrence-panel="semanal" ${frequency === "semanal" ? "" : "hidden"}>
        ${clientEditorSettingRow("calendar-days", "Dias", clientEditorMultiChoiceButtons("recurrenceWeekdays", weekdayOptions, weekdays, "task-recurrence-weekdays"), "task-recurrence-detail-row")}
      </div>
      <div data-task-recurrence-panel="mensal" ${frequency === "mensal" ? "" : "hidden"}>
        ${clientEditorSettingRow("calendar-range", "Regra", `
          <div class="task-recurrence-inline-rule">
            <span>Todo dia</span>
            <input class="task-recurrence-day-input" type="number" min="1" max="31" inputmode="numeric" value="${day}" data-task-recurrence-day-input />
            <span>de cada mês</span>
          </div>
        `, "task-recurrence-detail-row")}
      </div>
      <div data-task-recurrence-panel="anual" ${frequency === "anual" ? "" : "hidden"}>
        ${clientEditorSettingRow("calendar-range", "Regra", `
          <div class="task-recurrence-inline-rule annual">
            <span>Todo dia</span>
            <input class="task-recurrence-day-input" type="number" min="1" max="31" inputmode="numeric" value="${day}" data-task-recurrence-day-input />
            <span>de</span>
            ${clientEditorSelectControl("recurrenceMonth", monthOptions, String(month), "task-recurrence-month-select")}
          </div>
        `, "task-recurrence-detail-row")}
      </div>
      ${clientEditorSettingRow("calendar-x-2", "Termina", `
        <div class="task-recurrence-end-control">
          ${clientEditorChoiceButtons("recurrenceEndMode", [
            { value: "never", label: "Nunca" },
            { value: "date", label: "Em uma data" },
          ], endMode)}
          <input class="task-recurrence-end-date" type="date" value="${escapeAttr(recurrence?.ate || "")}" data-client-editor-field="recurrenceEndDate" ${endMode === "date" ? "" : "hidden"} />
        </div>
      `, "task-recurrence-detail-row")}
      <div class="task-recurrence-summary" data-task-recurrence-summary>
        <i data-lucide="repeat-2"></i>
        <span>${escapeHtml(recurrence ? TASK_RECURRENCE.summary(recurrence, baseDate) : "")}</span>
      </div>
    </div>
  `;
}

function renderTaskCenterMeetingEditorBody(draft, clientOptions, selectedClient) {
  const participantNames = String(draft.participants || ownerName(draft.ownerId || currentUser.id))
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  const participantOptions = activeTeamUsers().map((user) => ({ value: user.name, label: user.name, avatar: userInitials(user.name) }));
  return `
    <input type="hidden" value="${escapeAttr(draft.ownerId || currentUser.id)}" data-client-editor-field="ownerId" />
    <div class="client-editor-intro task-center-editor-intro">
      <input class="client-editor-title-input" type="text" value="${escapeAttr(draft.title || "")}" placeholder="Assunto da reunião" aria-label="Assunto da reunião" data-client-editor-field="title" />
      <textarea class="client-editor-description-input" rows="2" maxlength="1000" placeholder="Pauta: o que precisa ser tratado ou decidido" aria-label="Pauta da reunião" data-client-editor-field="description">${escapeHtml(draft.description || "")}</textarea>
    </div>
    <div class="client-editor-settings meeting-editor-settings">
      ${clientEditorSettingRow("building-2", "Cliente", clientEditorSelectControl("clientId", clientOptions, selectedClient, "task-center-client-select"))}
      ${clientEditorDateRow("Data", "date", draft.date || "")}
      ${clientEditorSettingRow("clock-3", "Horário", renderMeetingTimeControl(draft.time || "09:00", draft.endTime || "10:00"))}
      ${clientEditorSettingRow("video", "Formato", clientEditorChoiceButtons("format", [
        { value: "Presencial", label: "Presencial" },
        { value: "Videochamada", label: "Videochamada" },
        { value: "Telefone", label: "Telefone" },
      ], draft.format || "Videochamada"))}
      ${clientEditorSettingRow("link", "Link", `<input class="client-editor-inline-input" type="url" value="${escapeAttr(draft.location || "")}" placeholder="https://meet.google.com/..." data-client-editor-field="location" />`)}
      ${clientEditorSettingRow("users-round", "Participantes", clientEditorMultiChoiceButtons("participants", participantOptions, participantNames, "owner participants"))}
      ${clientEditorSettingRow("bell", "Lembrete", clientEditorChoiceButtons("reminderMinutes", [
        { value: "", label: "Nenhum" },
        { value: "15", label: "15 min" },
        { value: "30", label: "30 min" },
        { value: "1440", label: "1 dia" },
      ], String(draft.reminderMinutes ?? "")))}
    </div>
  `;
}

function renderMeetingTimeControl(startTime, endTime) {
  return `
    <div class="meeting-editor-time-control">
      <input type="time" value="${escapeAttr(startTime)}" data-client-editor-field="time" data-meeting-time-start />
      <span>até</span>
      <input type="time" value="${escapeAttr(endTime)}" data-client-editor-field="endTime" data-meeting-time-end />
      <small data-meeting-duration>${escapeHtml(meetingDurationLabel(startTime, endTime))}</small>
    </div>
  `;
}

function meetingDurationLabel(startTime, endTime) {
  const [startHour, startMinute] = String(startTime || "").split(":").map(Number);
  const [endHour, endMinute] = String(endTime || "").split(":").map(Number);
  if (![startHour, startMinute, endHour, endMinute].every(Number.isFinite)) return "";
  const duration = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
  if (duration <= 0) return "";
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;
  return [hours ? `${hours}h` : "", minutes ? `${minutes}min` : ""].filter(Boolean).join(" ");
}

function bindTaskCenterMeetingEditorInteractions() {
  const start = el.simpleDialogBody.querySelector("[data-meeting-time-start]");
  const end = el.simpleDialogBody.querySelector("[data-meeting-time-end]");
  const duration = el.simpleDialogBody.querySelector("[data-meeting-duration]");
  const updateDuration = () => {
    if (duration) duration.textContent = meetingDurationLabel(start?.value, end?.value);
  };
  start?.addEventListener("change", updateDuration);
  end?.addEventListener("change", updateDuration);
}

function openSimpleDialog(title, fields, onSave, options = {}) {
  taskEditorValidation?.abort();
  el.simpleDialog.className = `simple-dialog ${options.className || ""}`.trim();
  el.simpleDialogTitle.textContent = title;
  el.simpleDialogBody.className = "field-stack";
  if (el.simpleDialogFooterNote) {
    el.simpleDialogFooterNote.textContent = "";
    el.simpleDialogFooterNote.hidden = true;
  }
  if (el.simpleDialogSubtitle) {
    el.simpleDialogSubtitle.textContent = options.subtitle || "";
    el.simpleDialogSubtitle.hidden = !options.subtitle;
  }
  el.simpleDialogSave.innerHTML = options.saveLabel ? `<i data-lucide="${options.saveIcon || "save"}"></i> ${escapeHtml(options.saveLabel)}` : "Salvar";
  el.simpleDialogSave.disabled = false;
  el.simpleDialogBody.innerHTML = fields
    .map(
      (field) =>
        field.type === "section"
          ? `<div class="simple-section-title ${field.className || ""}">${escapeHtml(field.label)}</div>`
          : `
        <label class="${field.span === 2 ? "span-2" : ""}">${field.label}${field.required ? ` <span class="task-required-mark" aria-hidden="true">*</span>` : ""}
          ${simpleFieldControl(field)}
          ${field.required ? `<small class="task-required-error" data-task-due-error hidden>Defina o prazo para criar a tarefa</small>` : ""}
        </label>
      `
    )
    .join("");
  let saving = false;
  const refreshValidity = fields.some((field) => field.name === "dueDate" && field.required)
    ? bindTaskEditorValidation(el.simpleDialogBody, el.simpleDialogSave, "simple-field", () => saving)
    : () => { el.simpleDialogSave.disabled = false; return true; };
  el.simpleDialogSave.onclick = async () => {
    if (saving || !refreshValidity()) return;
    const values = {};
    el.simpleDialogBody.querySelectorAll("[data-simple-field]").forEach((input) => {
      values[input.dataset.simpleField] = input.value.trim();
    });
    saving = el.simpleDialogSave.disabled = true;
    try {
      const shouldClose = await onSave(values);
      if (shouldClose !== false) el.simpleDialog.close();
    } catch (error) {
      console.error(error);
      showSyncError(error);
    } finally {
      saving = false;
      refreshValidity();
    }
  };
  el.simpleDialogBody.querySelectorAll("[data-money-field]").forEach((input) => {
    input.addEventListener("input", () => {
      input.value = formatCurrencyValue(input.value);
    });
  });
  el.simpleDialog.showModal();
  refreshIcons();
}

function simpleFieldControl(field) {
  if (field.type === "textarea") {
    return `<textarea rows="${field.rows || 5}" ${field.maxLength ? `maxlength="${field.maxLength}"` : ""} placeholder="${escapeAttr(field.placeholder || "")}" data-simple-field="${field.name}">${escapeHtml(field.value)}</textarea>`;
  }

  if (field.type === "readonly") {
    return `<input type="text" value="${escapeAttr(field.value)}" data-simple-field="${field.name}" disabled />`;
  }

  if (field.type === "select") {
    return `<select data-simple-field="${field.name}">${(field.options || [])
      .map((option) => `<option value="${escapeAttr(option.value)}" ${option.value === field.value ? "selected" : ""}>${escapeHtml(option.label)}</option>`)
      .join("")}</select>`;
  }

  if (field.type === "money") {
    return `<input type="text" inputmode="numeric" value="${escapeAttr(formatCurrencyValue(field.value || ""))}" data-simple-field="${field.name}" data-money-field />`;
  }

  return `<input class="${field.type === "color" ? "color-input" : ""}" type="${field.type}" value="${escapeAttr(field.value)}" placeholder="${escapeAttr(field.placeholder || "")}" data-simple-field="${field.name}" ${field.required ? "required" : ""} />`;
}

function switchSection(sectionId) {
  if (window.ReduzSimDemo?.active && ["usersSection", "accountSection"].includes(sectionId)) return;
  if (sectionId === "usersSection" && currentUser.role !== "admin") return;
  if (sectionId === "statusSection" && currentUser.role !== "admin") return;
  if (sectionId === "billsSection" && currentUser.role !== "admin") return;
  if (sectionId === "accountSection" && currentUser.role === "admin") return;

  document.querySelectorAll(".app-section").forEach((section) => {
    section.hidden = section.id !== sectionId;
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.section === sectionId);
  });
  el.clientsTopbar.hidden = sectionId !== "clientsSection";
  el.newClientButton.hidden = sectionId !== "clientsSection";
  positionPrivacyToolbar(sectionId);
  if (sectionId === "tasksSection") {
    activeTaskDate = new Date();
    markNewTaskActivitiesRead();
    renderTaskCenter();
  }
  if (sectionId === "marketingSection") {
    activeMarketingDate = new Date();
    renderMarketing();
  }
  if (sectionId === "updatesSection") {
    el.updatesPeriodFilter.value = "30days";
    expandedPastUpdateDays.clear();
    collapsedUpdateDays.delete(activityDayKey(new Date()));
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    collapsedUpdateDays.delete(activityDayKey(yesterday));
    renderUpdates();
  }
  if (sectionId === "goalsSection") {
    activeGoalsMonth = currentMonthKey();
    activeGoalsYear = activeGoalsMonth.slice(0, 4);
    renderGoalsDashboard();
  }
  if (sectionId === "billsSection") {
    renderBillsDashboard();
  }
  if (sectionId === "dataSection") {
    renderDataDashboard();
  }
}

function positionPrivacyToolbar(sectionId) {
  if (!el.privacyToolbar) return;
  const header = sectionId === "clientsSection"
    ? el.clientsTopbar
    : document.querySelector(`#${sectionId} > .section-heading`);
  if (!header) return;
  let actions = header.querySelector(":scope > .inline-actions, :scope > .goals-header-actions");
  if (!actions) {
    actions = document.createElement("div");
    actions.className = "inline-actions";
    header.append(actions);
  }
  const goalsPeriodControl = sectionId === "goalsSection" ? actions.querySelector(".goals-month-control") : null;
  if (goalsPeriodControl) goalsPeriodControl.after(el.privacyToolbar);
  else actions.prepend(el.privacyToolbar);
}

function markNewTaskActivitiesRead() {
  const activities = unreadNewTaskActivities();
  if (!activities.length) return;
  activities.forEach((activity) => {
    activity.readBy = [...new Set([...(activity.readBy || []), currentUser.id])];
  });
  window.ReduzSimCloud
    ?.markActivitiesRead(activities.map((activity) => activity.id))
    .then(() => updateActivityReadBaseline(activities.map((activity) => activity.id)))
    .catch(showSyncError);
  renderTaskNavSignals();
  renderUpdates();
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
  document.querySelectorAll(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabId);
  });
  if (tabId === "summaryTab") {
    renderClientDialogMeta();
    renderClientSummaryPending();
    renderInssReduction();
  }
  if (tabId === "clientTab") {
    renderClientWorkControls();
    renderClientWorkDuration();
  }
}

function createEmptyClient() {
  const client = {
    id: id(),
    canonicalClientId: "",
    contractId: "",
    linkedRegularizationId: "",
    clientName: "",
    fullName: "",
    documentType: "cpf",
    cpf: "",
    phone: "",
    whatsappDdd: "",
    infoOwner: "",
    internalOwner: currentUser.id,
    folderPath: "",
    nextAction: "",
    statusIds: [],
    workTitle: "Obra principal",
    cno: "",
    workResponsible: "",
    workResponsiblePhone: "",
    destination: "",
    workType: "",
    concrete: "",
    state: "",
    contractClosedDate: "",
    startDate: "",
    endDate: "",
    area: "",
    monthly: [],
    tasks: [],
    deadlines: [],
    notes: [],
    history: [],
    documents: [],
    workersNotes: "",
    workerMessages: [],
    feeValue: "",
    inssOriginalValue: "",
    inssReducedValue: "",
    paymentMethod: "",
    installments: "",
    financeStatus: "Em andamento",
    financePaidInstallments: 0,
    clientOrigin: "",
    hasReferralCommission: "",
    referralCommission: "",
    referrer: "",
    commissionPaid: "",
    financeNotes: "",
    financeMessages: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return client;
}

function generateMonthsFromWorkDates() {
  const start = activeClient.startDate;
  const end = activeClient.endDate;
  if (!start || !end) {
    alert("Informe início e fim da obra na aba Cliente e obra.");
    return;
  }
  const months = monthRange(start, end);
  const existing = new Set(activeClient.monthly.map((row) => row.month));
  months.forEach((month) => {
    if (!existing.has(month)) activeClient.monthly.push(emptyMonth(month));
  });
  renderMonthlyTable();
}

function addMonthlyRow() {
  if (!activeClient) return;
  const existingMonths = (activeClient.monthly || [])
    .map((row) => row.month)
    .filter(isValidMonthlyCompetence)
    .sort();
  let nextMonth = existingMonths.length
    ? nextMonthKey(existingMonths.at(-1))
    : isValidMonthlyCompetence(activeClient.startDate?.slice(0, 7)) ? activeClient.startDate.slice(0, 7) : currentMonthKey();
  const existing = new Set(existingMonths);
  while (existing.has(nextMonth)) nextMonth = nextMonthKey(nextMonth);
  activeClient.monthly.push(emptyMonth(nextMonth));
  renderMonthlyTable();
}

function nextMonthKey(month) {
  const date = new Date(`${month}-01T00:00:00`);
  date.setMonth(date.getMonth() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthRange(startDate, endDate) {
  const start = new Date(`${startDate.slice(0, 7)}-01T00:00:00`);
  const end = new Date(`${endDate.slice(0, 7)}-01T00:00:00`);
  const result = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    result.push(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`);
    cursor.setMonth(cursor.getMonth() + 1);
  }
  return result;
}

function isValidMonthlyCompetence(value) {
  return typeof value === "string" && /^(?!0000)\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

function monthlyCompetenceError(value, rowId, rows = []) {
  if (!isValidMonthlyCompetence(value)) return "Informe o mês e o ano da competência.";
  if (rows.some((row) => row.id !== rowId && row.month === value)) return "Essa competência já está cadastrada.";
  return "";
}

function emptyMonth(month = currentMonthKey()) {
  if (!isValidMonthlyCompetence(month)) throw new Error("Informe o mes e o ano da competencia.");
  return {
    id: id(),
    month,
    receiptSent: false,
    receiptSigned: false,
    remunerationSent: false,
    guideIssued: false,
    guideSent: false,
    guidePaid: false,
    notes: "",
  };
}

function normalizeMonthRow(row = {}) {
  return {
    id: row.id || id(),
    month: row.month || "",
    receiptSent: Boolean(row.receiptSent),
    receiptSigned: Boolean(row.receiptSigned),
    remunerationSent: Boolean(row.remunerationSent),
    guideIssued: Boolean(row.guideIssued),
    guideSent: Boolean(row.guideSent),
    guidePaid: Boolean(row.guidePaid),
    notes: row.notes || "",
  };
}

function emptyTask() {
  return {
    id: id(),
    title: "",
    description: "",
    followUpNotes: "",
    ownerId: currentUser.id,
    dueDate: localDateKey(),
    status: "Pendente",
    priority: "Normal",
    recorrencia: null,
    proximaGerada: false,
    recurrenceParentId: "",
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    updatedAt: null,
    completedAt: null,
    annotations: [],
    history: [],
  };
}

function emptyDeadline() {
  return {
    id: id(),
    title: "",
    description: "",
    type: "Interno",
    ownerId: currentUser.id,
    date: "",
    status: "Pendente",
    reminderDays: "3",
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    updatedAt: null,
    completedAt: null,
  };
}

function emptyDocument() {
  return { id: id(), name: "", status: "Pendente", path: "" };
}

function getClientStatuses(client) {
  const active = new Set(client.statusIds || []);
  return state.statuses.filter((status) => active.has(status.id));
}

function isClientFinished(client) {
  return getClientStatuses(client).some((status) => normalize(status.name) === "finalizado");
}

function ownerName(userId) {
  return state.users.find((user) => user.id === userId)?.name || "Sem responsável";
}

function ownerSummary(userIds = []) {
  const names = [...new Set(userIds.filter(Boolean).map((userId) => ownerName(userId)))];
  if (!names.length) return "sem responsável";
  if (names.length <= 2) return names.join(", ");
  return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
}

function activeTeamUsers() {
  return state.users.filter((user) => user.enabled !== false);
}

function userOptions(selectedId) {
  return state.users.filter((user) => user.enabled !== false || user.id === selectedId)
    .map((user) => `<option value="${escapeAttr(user.id)}" ${user.id === selectedId ? "selected" : ""} ${user.enabled === false ? "disabled" : ""}>${escapeHtml(user.name)}</option>`).join("");
}

function taskStatusOptions(selected = "Pendente") {
  return taskStatusValues()
    .map((value) => `<option value="${value}" ${selected === value ? "selected" : ""}>${value}</option>`)
    .join("");
}

function taskStatusValues() {
  return ["Pendente", "Em andamento", "Concluída"];
}

function normalizeTaskStatus(status) {
  const label = localizeLabel(status || "");
  if (isCompletedTaskStatus(label)) return "Concluída";
  if (label === "Em andamento" || isWaitingTaskStatus(label)) return "Em andamento";
  return "Pendente";
}

function taskEditorStatusChoices(draft) {
  return taskStatusValues().filter((status) => status !== "Concluída" || draft.status === status)
    .map((status) => ({ value: status, label: status }));
}

function isValidTaskDueDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function taskDueDateWithFallback(task, parentCreatedAt = "") {
  const created = String(task.createdAt || "").slice(0, 10);
  const parent = String(parentCreatedAt || "").slice(0, 10);
  return [task.dueDate, created, parent].find(isValidTaskDueDate) || localDateKey();
}

function isCompletedTaskStatus(status) {
  return ["Concluída", "Concluído"].includes(localizeLabel(status || ""));
}

function taskRecurrenceFromEditorValues(values = {}) {
  const frequency = values.recurrenceFrequency || "";
  if (!frequency) return null;
  return TASK_RECURRENCE.normalize({
    frequencia: frequency,
    soDiasUteis: values.recurrenceDailyMode === "business",
    diasSemana: String(values.recurrenceWeekdays || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean)
      .map(Number)
      .filter(Number.isInteger),
    dia: values.recurrenceDay,
    mes: values.recurrenceMonth,
    ate: values.recurrenceEndMode === "date" ? values.recurrenceEndDate || null : null,
  });
}

function createNextRecurringTask(task, context = {}) {
  if (task?.monthlyRoutine) return null;
  const recurrence = TASK_RECURRENCE.normalize(task?.recorrencia);
  if (!task || !recurrence || task.proximaGerada) return null;

  task.proximaGerada = true;
  const nextDueDate = TASK_RECURRENCE.nextOccurrence(recurrence, task.dueDate || localDateKey());
  if (!nextDueDate) return null;

  const now = new Date().toISOString();
  const common = {
    ...task,
    id: id(),
    dueDate: nextDueDate,
    status: "Pendente",
    recorrencia: recurrence,
    proximaGerada: false,
    recurrenceParentId: task.id,
    createdBy: currentUser.id,
    createdAt: now,
    updatedAt: now,
    completedAt: null,
    annotations: [],
    history: [{
      id: id(),
      text: "Criada automaticamente pela repetição",
      actorId: currentUser.id,
      createdAt: now,
    }],
  };

  if (context.client) {
    const nextTask = normalizeClientTask(common, context.client, currentUser.id);
    context.client.tasks = Array.isArray(context.client.tasks) ? context.client.tasks : [];
    context.client.tasks.push(nextTask);
    context.client.updatedAt = now;
    addHistoryEntry(context.client, "Próxima tarefa recorrente criada", [
      `${nextTask.title || "Tarefa sem título"} · ${formatDate(nextTask.dueDate)}.`,
    ]);
    recordActivity("task", `Criou próxima tarefa recorrente em ${context.client.clientName || "cliente"}.`, nextTask.title || "Tarefa sem título", taskActivityOptions(nextTask, {
      clientId: context.client.id,
      clientSource: context.clientSource || "inss",
      clientName: context.client.clientName,
    }));
    return nextTask;
  }

  const nextTask = normalizeInternalTask(common);
  state.internalTasks.unshift(nextTask);
  recordActivity("task", `Criou próxima tarefa recorrente: ${nextTask.title || "Tarefa sem título"}.`, `Prazo: ${formatDate(nextTask.dueDate)}.`, taskActivityOptions(nextTask, {
    internalTaskId: nextTask.id,
    visibility: nextTask.visibility,
  }));
  return nextTask;
}

function renderTaskQuickFilters() {
  if (!el.taskMineFilterButton) return;
  el.taskMineFilterButton.classList.toggle("active", taskMineOnly);
  el.taskMineFilterButton.setAttribute("aria-pressed", String(taskMineOnly));
}

function taskPriorityValues() {
  return ["Normal", "Importante", "Urgente"];
}

function normalizeTaskPriority(value) {
  return normalizeSelectValue(value, taskPriorityValues()) || "Normal";
}

function deadlineTypeOptions(selected = "Interno") {
  return deadlineTypeValues()
    .map((value) => `<option value="${value}" ${selected === value ? "selected" : ""}>${value}</option>`)
    .join("");
}

function deadlineTypeValues() {
  return ["Guia", "Receita", "Cliente", "Interno", "NF", "Outro"];
}

function destinationValues() {
  return [
    "Residencial unifamiliar",
    "Residencial multifamiliar",
    "Comercial salas e lojas",
    "Galpão industrial",
    "Casa popular",
    "Conjunto habitacional popular",
    "Edifício de garagens",
  ];
}

function destinationList(value) {
  if (Array.isArray(value)) return value.map((item) => normalizeSelectValue(item, destinationValues())).filter(Boolean);
  return String(value || "")
    .split(/\s*\+\s*|\s*,\s*/)
    .map((item) => normalizeSelectValue(item, destinationValues()))
    .filter(Boolean);
}

function documentStatusOptions(selected = "Pendente") {
  return ["Pendente", "Recebido", "Aprovado", "Inválido", "Não possui"]
    .map((value) => `<option value="${value}" ${selected === value ? "selected" : ""}>${value}</option>`)
    .join("");
}

function formatFieldValue(field, value) {
  if (field === "clientName") return value;
  if (field === "cpf") return formatDocumentNumber(value, activeClient?.documentType || "cpf");
  if (field === "cno") return formatCnoNumber(value);
  if (field === "phone" || field === "workResponsiblePhone") return formatPhoneNumber(value);
  if (field === "area") return formatAreaValue(value);
  if (field === "feeValue") return formatCurrencyValue(value);
  if (field === "inssOriginalValue" || field === "inssReducedValue") return formatCurrencyValue(value);
  if (field === "referralCommission") return formatCurrencyValue(value);
  return value;
}

function documentTypeForClient(client = {}) {
  if (client.documentType === "cnpj" || client.documentType === "cpf") return client.documentType;
  return onlyDigits(client.cpf).length > 11 ? "cnpj" : "cpf";
}

function formatDocumentNumber(value, type = "cpf") {
  const digits = onlyDigits(value).slice(0, type === "cnpj" ? 14 : 11);
  if (type === "cnpj") {
    return digits
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return digits
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/(\d{3})(\d)/, "$1-$2");
}

function formatCnoNumber(value) {
  return onlyDigits(value).slice(0, 12)
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{5})(\d)/, ".$1/$2");
}

function formatClientCnoInput(input) {
  const digitsBeforeCaret = onlyDigits(input.value.slice(0, input.selectionStart ?? input.value.length)).length;
  const formatted = formatCnoNumber(input.value);
  input.value = formatted;
  let position = 0;
  let digits = 0;
  while (position < formatted.length && digits < digitsBeforeCaret) {
    if (/\d/.test(formatted[position])) digits++;
    position++;
  }
  input.setSelectionRange(position, position);
  return formatted;
}

function formatPhoneNumber(value) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 10) {
    return digits.replace(/^(\d{2})(\d{0,4})(\d{0,4}).*/, (_, ddd, start, end) => {
      return `(${ddd}) ${start}${end ? `-${end}` : ""}`;
    });
  }

  return digits.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, (_, ddd, start, end) => {
    return `(${ddd}) ${start}${end ? `-${end}` : ""}`;
  });
}

function formatAreaValue(value) {
  const digits = onlyDigits(value);
  if (!digits) return "";

  const padded = digits.padStart(3, "0");
  const integer = padded.slice(0, -2).replace(/^0+(?=\d)/, "");
  const decimal = padded.slice(-2);
  const groupedInteger = Number(integer || "0").toLocaleString("pt-BR");
  return `${groupedInteger},${decimal} m²`;
}

function areaInputValue(value) {
  return String(value || "").replace(/\s*m²\s*$/i, "").trim();
}

function currencyInputValue(value) {
  return String(value || "").replace(/^R\$\s*/i, "").trim();
}

function formatCurrencyDecimalInput(value) {
  return currencyInputValue(formatCurrencyValue(value));
}

function formatCurrencyValue(value) {
  const digits = onlyDigits(value);
  if (!digits) return "";
  const cents = Number(digits) / 100;
  return cents.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatFlexibleCurrencyValue(value) {
  const amount = flexibleCurrencyAmount(value);
  return amount === null ? "" : calculatedCurrency(amount);
}

function flexibleCurrencyAmount(value) {
  const text = String(value || "").trim();
  if (!text) return null;
  if (/^\d+$/.test(text)) return Number(text);
  const clean = text.replace(/[^\d,.-]/g, "");
  if (!clean) return null;
  if (clean.includes(",")) {
    const normalized = clean.replace(/\./g, "").replace(",", ".");
    const amount = Number(normalized);
    return Number.isNaN(amount) ? null : amount;
  }
  const normalized = clean.replace(/\./g, "");
  const amount = Number(normalized);
  return Number.isNaN(amount) ? null : amount;
}

function currencyAmount(value) {
  const digits = onlyDigits(value);
  return digits ? Number(digits) / 100 : null;
}

function calculatedCurrency(value) {
  if (value === null || Number.isNaN(value)) return "Não informado";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calculatedPercent(value) {
  if (value === null || Number.isNaN(value)) return "Não informado";
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}

function financePaymentMethods() {
  return ["Pix", "Boleto", "Dinheiro", "Cartão de crédito", "Transferência"];
}

function normalizeFinancePaymentMethod(value) {
  const aliases = { cartao: "Cartão de crédito" };
  return normalizeSelectValue(aliases[normalize(value)] || value, financePaymentMethods());
}

function isCreditCardPaymentMethod(value) {
  return ["cartao", "cartao de credito"].includes(normalize(value));
}

function applyAutomaticCreditCardPaymentState(client = {}) {
  if (!isCreditCardPaymentMethod(client.paymentMethod)) return false;
  client.financePaidInstallments = financeInstallmentCount(client.installments);
  client.financeStatus = "Pago";
  return true;
}

function normalizeInstallmentsValue(value) {
  if (normalize(value) === "sem parcelas") return "Sem parcelas";
  const digits = onlyDigits(value);
  if (!digits) return "";
  const count = Number(digits);
  if (count < 1 || count > 20) return "";
  return String(count);
}

function financeInstallmentCount(value) {
  if (normalize(value) === "sem parcelas") return 1;
  const count = Number(value);
  return Number.isFinite(count) && count >= 1 ? Math.min(20, Math.floor(count)) : 1;
}

function normalizeFinancePaidInstallments(value, installments, financeStatus) {
  const count = financeInstallmentCount(installments);
  if (value === undefined || value === null || value === "") {
    return normalizeFinanceStatus(financeStatus) === "Pago" ? count : 0;
  }
  const paid = Number(value);
  if (!Number.isFinite(paid)) return 0;
  return Math.max(0, Math.min(count, Math.floor(paid)));
}

function normalizeReferralCommissionChoice(client = {}) {
  const selected = normalizeSelectValue(client.hasReferralCommission, ["Sim", "Não"]);
  if (selected) return selected;
  return client.referralCommission || client.commissionPaid ? "Sim" : "";
}

function clientOriginValues() {
  return ["BNI", "Instagram", "Facebook", "Outdoor", "Panfleto", "Prospecção ativa", "Site", "Indicação"];
}

function normalizeClientOrigin(client = {}) {
  const selected = normalizeSelectValue(client.clientOrigin, clientOriginValues());
  if (selected) return selected;
  return client.referrer || client.referralCommission || client.commissionPaid ? "Indicação" : "";
}

function normalizeFinanceStatus(value) {
  const aliases = {
    pendente: "Em andamento",
    parcial: "Em andamento",
  };
  return normalizeSelectValue(aliases[normalize(value)] || value, ["Pago", "Em andamento", "Atrasado"]);
}

function onlyDigits(value) {
  return String(value || "").replace(/\D/g, "");
}

function normalizeClientSelectValues(client) {
  const destinationAliases = {
    residencial: "Residencial unifamiliar",
  };
  const workTypeAliases = {
    construcao: "Alvenaria",
    construção: "Alvenaria",
    mista: "Madeira ou mista",
    "pre moldada": "Pré-moldada",
  };
  const rawDestination = destinationAliases[normalize(client.destination)] || client.destination;
  client.destination = destinationList(rawDestination).join(" + ");
  client.workType = normalizeSelectValue(workTypeAliases[normalize(client.workType)] || client.workType, ["Alvenaria", "Madeira", "Madeira ou mista", "Pré-moldada"]);
  client.concrete = normalizeSelectValue(client.concrete, ["Sim", "Não"]);
  client.state = normalizeSelectValue(String(client.state || "").toUpperCase(), brazilianStates());
  client.feeValue = formatCurrencyValue(client.feeValue || "");
  client.inssOriginalValue = formatCurrencyValue(client.inssOriginalValue || "");
  client.inssReducedValue = formatCurrencyValue(client.inssReducedValue || "");
  client.paymentMethod = normalizeFinancePaymentMethod(client.paymentMethod);
  client.installments = normalizeInstallmentsValue(client.installments);
  client.financeStatus = normalizeFinanceStatus(client.financeStatus);
  client.financePaidInstallments = normalizeFinancePaidInstallments(client.financePaidInstallments, client.installments, client.financeStatus);
  applyAutomaticCreditCardPaymentState(client);
  client.clientOrigin = normalizeClientOrigin(client);
  client.hasReferralCommission = normalizeReferralCommissionChoice(client);
  client.referralCommission = formatCurrencyValue(client.referralCommission || "");
  client.commissionPaid = normalizeSelectValue(client.commissionPaid, ["Sim", "Não"]);
  client.financeMessages = normalizeFinanceMessages(client, client.internalOwner || currentUser?.id || "");
}

function normalizeSelectValue(value, options) {
  if (!value) return "";
  const match = options.find((option) => normalize(option) === normalize(value));
  return match || "";
}

function brazilianStates() {
  return ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
}

function taskUrgency(item) {
  if (["Concluída", "Concluído"].includes(localizeLabel(item.status))) return "done";
  if (!item.date) return "no-date";
  const today = localDateKey();
  if (item.date < today) return "overdue";
  if (item.date === today) return "today";
  return "upcoming";
}

function urgencyLabel(urgency) {
  return {
    overdue: "Atrasada",
    waiting: "Aguardando retorno",
    today: "Hoje",
    upcoming: "Próxima",
    "no-date": "Sem prazo",
    done: "Concluída",
  }[urgency] || "Aberta";
}

function isWaitingTaskStatus(status) {
  return ["Aguardando cliente", "Aguardando terceiro"].includes(localizeLabel(status || ""));
}

function weekDays(date) {
  const start = startOfWeek(date);
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function startOfWeek(date) {
  const start = new Date(date);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + diff);
  start.setHours(0, 0, 0, 0);
  return start;
}

function monthCalendarDays(date) {
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const start = startOfWeek(first);
  const end = addDays(startOfWeek(last), 6);
  const days = [];
  for (let cursor = new Date(start); cursor <= end; cursor = addDays(cursor, 1)) {
    days.push(new Date(cursor));
  }
  return days;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  next.setHours(0, 0, 0, 0);
  return next;
}

function weekdayLabel(date) {
  return date.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
}

function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function nearestDate(deadlines) {
  return deadlines
    .filter((deadline) => deadline.date)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
}

function financeColor(status) {
  return {
    Pago: "#15803d",
    Parcial: "#2f80ed",
    Atrasado: "#d14343",
    Pendente: "#c78000",
  }[status] || "#6b7280";
}

function formatDate(dateValue) {
  if (!dateValue) return "";
  const date = new Date(`${dateValue}T00:00:00`);
  return date.toLocaleDateString("pt-BR");
}

function formatShortDate(dateValue) {
  const date = dateValue instanceof Date ? dateValue : new Date(`${dateValue}T00:00:00`);
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

function formatShortDateTime(dateValue) {
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

function formatDateTime(dateValue) {
  return new Date(dateValue).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/\n/g, "&#10;");
}

function id() {
  return makeId();
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
