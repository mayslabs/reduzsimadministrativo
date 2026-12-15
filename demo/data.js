(() => {
  function createState(reference = new Date()) {
    const today = new Date(reference);
    today.setHours(12, 0, 0, 0);
    const date = (value) => [value.getFullYear(), String(value.getMonth() + 1).padStart(2, "0"), String(value.getDate()).padStart(2, "0")].join("-");
    const day = (offset) => { const result = new Date(today); result.setDate(result.getDate() + offset); return date(result); };
    const month = (offset) => date(new Date(today.getFullYear(), today.getMonth() + offset, 1)).slice(0, 7);
    const stamp = (offset) => `${day(offset)}T12:00:00.000Z`;
    const money = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    const owner = "demo-admin", assistant = "demo-assistant";
    const users = [
      { id: owner, name: "Ana", email: "ana@example.invalid", role: "admin", enabled: true },
      { id: assistant, name: "Bruno", email: "bruno@example.invalid", role: "user", enabled: true },
    ];
    const statuses = [
      ["demo-status-esocial", "eSocial em andamento", "#009B77"],
      ["demo-status-signatures", "Recibos para assinatura", "#074D40"],
      ["demo-status-documents", "Documentos da obra pendentes", "#8A8A8A"],
      ["demo-status-guide", "Guia enviada ao cliente", "#009B77"],
      ["demo-status-finished", "Finalizado", "#5C5C5C"],
      ["demo-status-process", "Processo administrativo", "#074D40"],
    ].map(([id, name, color]) => ({ id, name, color }));
    const workNames = ["Residencial Horizonte", "Casa Jardim", "Edifício Exemplo", "Casa da Serra", "Vila das Flores", "Espaço Comercial", "Residencial Lago", "Casa Vista", "Projeto Aurora", "Residencial Sol"];
    const task = (id, title, offset, completed = false, ownerId = owner) => ({
      id, title, description: "Atividade fictícia para demonstração do acompanhamento da obra.", ownerId, createdBy: owner,
      dueDate: day(offset), startDate: day(Math.min(0, offset)), status: completed ? "Concluída" : "Pendente",
      priority: id.endsWith("1") ? "Importante" : "Normal", visibility: "team", createdAt: stamp(-8),
      completedAt: completed ? stamp(-1) : null, updatedAt: null, annotations: [], history: [],
    });
    const mondayOffset = -((today.getDay() + 6) % 7);
    const clients = workNames.map((workTitle, index) => {
      const id = `demo-client-${index + 1}`;
      const done = index >= 8;
      const taskDate = index < 2 ? mondayOffset - 7 - index : mondayOffset + ((index - 2) % 7);
      const competence = (offset, finished) => ({
        id: `${id}-month-${month(offset)}`, month: month(offset), receiptSent: true, receiptSigned: finished || index % 2 === 0,
        remunerationSent: finished, guideIssued: finished, guideSent: finished, guidePaid: finished && index % 3 !== 0, notes: "Exemplo fictício.",
      });
      return {
        id, clientName: `Cliente exemplo ${String(index + 1).padStart(2, "0")}`, fullName: `Cliente exemplo ${index + 1}`,
        documentType: index === 2 ? "cnpj" : "cpf", cpf: index === 2 ? "00.000.000/0000-00" : "000.000.000-00",
        phone: "", whatsappDdd: "", workResponsible: "Responsável de demonstração", workResponsiblePhone: "",
        internalOwner: owner, workTitle: `${workTitle} (fictício)`, cno: "00.000.00000/00", folderPath: "", nextAction: "",
        destination: index === 5 ? "Comercial salas e lojas" : index === 2 ? "Residencial multifamiliar" : "Residencial unifamiliar",
        workType: "Alvenaria", concrete: index % 2 ? "Sim" : "Não", state: ["TO", "MT", "GO", "DF"][index % 4],
        area: `${120 + index * 37},50 m²`, startDate: `${month(-4)}-01`, endDate: `${month(6)}-28`,
        contractClosedDate: `${month(-(index % 5))}-${String(3 + index).padStart(2, "0")}`,
        statusIds: [statuses[done ? 4 : index % 4].id], monthly: [competence(-1, true), competence(0, done)],
        tasks: [task(`${id}-task-1`, `Conferir documentos · ${month(0).split("-").reverse().join("/")}`, taskDate, done, index % 2 ? assistant : owner), task(`${id}-task-2`, "Enviar atualização do acompanhamento", mondayOffset + ((index + 3) % 7), index % 3 === 0)],
        deadlines: done ? [] : [{ id: `${id}-deadline`, title: "Conferência da guia (exemplo)", date: day(5 + index), type: "Guia", ownerId: owner, status: "Pendente", createdAt: stamp(-5) }],
        notes: [
          { id: `${id}-note-1`, text: "Registro fictício: documentos recebidos para conferência. Nenhum cliente real está representado aqui.", userId: owner, createdAt: stamp(-2), updatedAt: null, pinned: index === 0, pinnedAt: index === 0 ? stamp(-2) : null },
          { id: `${id}-note-2`, text: "Exemplo de acompanhamento: combinar o próximo retorno com o responsável pela obra.", userId: assistant, createdAt: stamp(-4), updatedAt: null, pinned: false },
        ],
        history: [{ id: `${id}-history`, title: "Card criado", details: ["Card fictício incluído para demonstração."], type: "system", userId: owner, createdAt: stamp(-20 - index), updatedAt: null }],
        documents: [{ id: `${id}-doc`, name: "Alvará", status: "Recebido", path: "" }], workerMessages: [], financeMessages: [],
        feeValue: money(2800 + index * 430), inssOriginalValue: money(25000 + index * 3400), inssReducedValue: money(12500 + index * 1200),
        paymentMethod: index % 2 ? "Pix" : "Boleto", installments: "3", financeStatus: index % 3 ? "Em andamento" : "Pago",
        financePaidInstallments: index % 3 ? 1 : 3, clientOrigin: ["Instagram", "Indicação", "Google"][index % 3],
        createdAt: stamp(-20 - index * 8), updatedAt: stamp(-index),
      };
    });
    const companyBills = [
      ["Aluguel do escritório (exemplo)", 1500, "bill-category-aluguel", "Pago", 5],
      ["Internet (exemplo)", 119.9, "bill-category-internet", "Pago", 10],
      ["Energia (exemplo)", 245.6, "bill-category-energia", "A pagar", 18],
      ["Equipe (exemplo)", 3000, "bill-category-pessoal", "Pago", 5],
      ["Assinatura de software (exemplo)", 89.9, "bill-category-sistema", "A pagar", 25],
    ].map(([description, amount, categoriaId, status, due], index) => ({
      id: `demo-bill-${index}`, description, amount: money(amount), categoriaId, status, recurring: true,
      year: String(today.getFullYear()), month: String(today.getMonth() + 1).padStart(2, "0"), dueDate: `${month(0)}-${String(due).padStart(2, "0")}`,
      paidAt: status === "Pago" ? stamp(-2) : "", createdAt: stamp(-15), updatedAt: stamp(-2),
    }));
    companyBills.push({ id: "demo-card", description: "Cartão de crédito (exemplo)", isCartao: true, amount: money(240), status: "A pagar", year: String(today.getFullYear()), month: String(today.getMonth() + 1).padStart(2, "0"), dueDate: `${month(0)}-20`, createdAt: stamp(-10), itensFatura: [{ id: "demo-card-item", contaId: "demo-card", data: day(-3), descricao: "Material de escritório fictício", valor: money(120), categoriaId: "bill-category-outros" }] });
    return {
      users, statuses, clients, regularizationClients: [], guidanceItems: [], guidanceQuestions: [],
      internalTasks: [task("demo-internal-1", "Revisar a agenda da semana", 0), task("demo-internal-2", "Planejar os próximos atendimentos", 2, false, assistant)],
      meetings: [{ id: "demo-meeting", title: "Reunião de acompanhamento (exemplo)", date: day(1), time: "14:00", endTime: "14:30", participants: "Equipe de demonstração", ownerId: owner, createdBy: owner, format: "Videochamada", createdAt: stamp(-2) }],
      marketingItems: ["Documentos necessários para a obra", "Planejamento do acompanhamento", "Dúvidas frequentes sobre regularização"].map((title, index) => ({ id: `demo-marketing-${index}`, kind: "content", title: `${title} (exemplo)`, format: ["Reels", "Carrossel", "Post"][index], channel: "Instagram", status: ["Roteiro", "Edição", "Agendado"][index], ownerId: owner, productionDate: day(index), publishDate: day(index + 1), createdAt: stamp(-5), updatedAt: stamp(-index), tasks: [], history: [] })),
      activities: clients.slice(0, 5).map((client, index) => ({ id: `demo-activity-${index}`, type: "note", title: `Anotação de demonstração em ${client.clientName}`, detail: "Registro inteiramente fictício.", clientId: client.id, clientName: client.clientName, actorId: owner, visibility: "team", readBy: [], createdAt: stamp(-index) })),
      companyBills, companyBillCategories: [], regularizationFieldDefinitions: [], regularizationStatusDefinitions: [],
      goals: { floor: money(15000), target: money(22000), stretch: money(30000) },
    };
  }
  globalThis.ReduzSimDemoData = Object.freeze({ createState });
})();
