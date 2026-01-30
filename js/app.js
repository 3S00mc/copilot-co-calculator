/**
 * APP - Orquestrador da aplicação
 * 
 * Responsável por:
 * - Inicialização da aplicação
 * - Fluxo de dados entre componentes
 * - Gerenciamento de eventos
 * 
 * Fluxo: UI → app.js → calculator.js → UI
 *        app.js → RoutesDB
 */

/**
 * Inicializa a aplicação
 * Popula cidades e configura event listeners
 */
function initializeApp() {
  // Obter todas as cidades do RoutesDB e popular datalist
  const cities = RoutesDB.getAllCities();
  populateCities(cities);

  // Ouvir submit do formulário
  const form = document.getElementById('calculator-form');
  form.addEventListener('submit', handleFormSubmit);

  // Ouvir mudança no checkbox de distância manual
  const manualDistanceCheckbox = document.getElementById('manual-distance');
  manualDistanceCheckbox.addEventListener('change', handleManualDistanceToggle);

  // Ouvir mudança nos campos de origem/destino para auto-popular distância
  const originInput = document.getElementById('origin');
  const destinationInput = document.getElementById('destination');
  
  originInput.addEventListener('change', handleRouteChange);
  destinationInput.addEventListener('change', handleRouteChange);

  console.log('✓ Aplicação inicializada');
}

/**
 * Manipula o envio do formulário
 * Coordena coleta de dados, validações e cálculos
 * 
 * @param {Event} event - Evento de submit
 */
function handleFormSubmit(event) {
  event.preventDefault();

  // Limpar seções anteriores
  toggleHiddenSections();

  // Coletar dados do formulário
  const formData = getFormData();

  // Validar campos obrigatórios
  if (!formData.origin.trim()) {
    showError('Por favor, informe a cidade de origem.');
    return;
  }

  if (!formData.destination.trim()) {
    showError('Por favor, informe a cidade de destino.');
    return;
  }

  if (!formData.transport) {
    showError('Por favor, selecione um modo de transporte.');
    return;
  }

  if (formData.origin.toLowerCase() === formData.destination.toLowerCase()) {
    showError('Origem e destino não podem ser a mesma cidade.');
    return;
  }

  // Obter distância
  let distance = formData.distance;

  if (!formData.manualDistanceEnabled) {
    // Buscar distância automaticamente do RoutesDB
    distance = RoutesDB.findDistance(formData.origin, formData.destination);

    if (distance === null) {
      showError('Rota não encontrada no banco de dados. Use a opção de inserir distância manualmente.');
      return;
    }
  }

  // Validar distância
  if (!validateDistance(distance)) {
    showError('Distância deve ser um número positivo.');
    return;
  }

  // Obter fator de emissão
  const emissionFactor = CONFIG.EMISSION_FACTORS[formData.transport];

  if (emissionFactor === undefined) {
    showError('Modo de transporte inválido.');
    return;
  }

  // Calcular emissão
  const emission = calculateEmission(distance, emissionFactor);

  // Calcular comparação entre modos de transporte
  const comparison = Calculator.compareTransportModes(distance);

  // Identificar baseline para calcular economia
  const baseline = comparison.find(item => item.isBaseline);
  const currentMode = comparison.find(item => item.mode === formData.transport);
  const economy = {
    kg: baseline.emission - currentMode.emission,
    percent: currentMode.differencePercent
  };

  // Exibir resultado
  showResult({
    emission,
    distance,
    transport: formData.transport,
    origin: formData.origin,
    destination: formData.destination,
    economy
  });

  // Exibir comparação entre modos
  showComparison(comparison);

  // Calcular e exibir créditos de carbono
  const credits = emission / 1000; // Converter kg para toneladas
  const creditsPriceMin = credits * 5;   // $5 por tCO2e (mínimo)
  const creditsPriceMax = credits * 25;  // $25 por tCO2e (máximo)
  const creditsPriceAvg = credits * 15;  // $15 por tCO2e (médio)

  showCarbonCredits({
    emission,
    credits,
    priceMin: creditsPriceMin,
    priceMax: creditsPriceMax,
    priceAvg: creditsPriceAvg
  });

  console.log('✓ Cálculo realizado:', { emission, distance, transport: formData.transport });
}

/**
 * Manipula o toggle do checkbox de distância manual
 * Habilita/desabilita o campo de distância para edição
 * 
 * @param {Event} event - Evento de change
 */
function handleManualDistanceToggle(event) {
  const isManualEnabled = event.target.checked;
  setDistanceReadonly(isManualEnabled);

  if (!isManualEnabled) {
    // Se desabilitou modo manual, tenta auto-preencher
    handleRouteChange();
  }
}

/**
 * Manipula mudança nos campos de origem ou destino
 * Tenta auto-preencher a distância se rota existir
 */
function handleRouteChange() {
  const formData = getFormData();

  // Pular se está em modo manual
  if (formData.manualDistanceEnabled) {
    return;
  }

  // Pular se campos vazios
  if (!formData.origin.trim() || !formData.destination.trim()) {
    clearDistance();
    return;
  }

  // Tentar encontrar distância
  const distance = RoutesDB.findDistance(formData.origin, formData.destination);

  const distanceInput = document.getElementById('distance');
  
  if (distance !== null) {
    distanceInput.value = distance;
    console.log(`✓ Distância auto-preenchida: ${distance} km`);
  } else {
    clearDistance();
  }
}

/**
 * Inicia a aplicação quando o DOM está pronto
 */
document.addEventListener('DOMContentLoaded', initializeApp);
