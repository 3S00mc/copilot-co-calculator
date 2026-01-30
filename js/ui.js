/**
 * UI - Camada de apresentação
 * 
 * Responsável por toda interação com o DOM.
 * Não realiza cálculos, apenas renderização e coleta de dados.
 */

/**
 * Popula a datalist com cidades disponíveis
 * 
 * @param {string[]} cities - Array de nomes de cidades
 */
function populateCities(cities) {
  const datalist = document.getElementById('cities-list');
  
  // Limpar conteúdo anterior
  datalist.innerHTML = '';

  // Adicionar cada cidade como option
  cities.forEach(city => {
    const option = document.createElement('option');
    option.value = city;
    datalist.appendChild(option);
  });
}

/**
 * Coleta os dados do formulário
 * 
 * @returns {Object} Objeto com dados do formulário
 *   - origin: string
 *   - destination: string
 *   - transport: string (bycicle|car|bus|truck)
 *   - manualDistanceEnabled: boolean
 *   - distance: number|null
 */
function getFormData() {
  const origin = document.getElementById('origin').value;
  const destination = document.getElementById('destination').value;
  const transport = document.querySelector('input[name="transport"]:checked')?.value;
  const manualDistanceEnabled = document.getElementById('manual-distance').checked;
  const distanceValue = document.getElementById('distance').value;

  return {
    origin,
    destination,
    transport,
    manualDistanceEnabled,
    distance: distanceValue ? Number(distanceValue) : null
  };
}

/**
 * Exibe resultado na seção de resultados
 * 
 * @param {Object} data - Dados a renderizar
 *   - emission: number (kg CO2)
 *   - distance: number (km)
 *   - transport: string
 *   - origin: string
 *   - destination: string
 *   - economy: object { kg, percent }
 */
function showResult(data) {
  const resultsSection = document.getElementById('results');

  const transportLabel = {
    bycicle: 'Bicicleta',
    car: 'Carro',
    bus: 'Ônibus',
    truck: 'Caminhão'
  };

  const label = transportLabel[data.transport] || 'Desconhecido';

  // Preencher dados do resultado
  document.getElementById('results-route').textContent = `${data.origin} → ${data.destination}`;
  document.getElementById('results-transport').textContent = label;
  document.getElementById('results-distance').textContent = `${data.distance.toFixed(2)} km`;
  document.getElementById('results-emission').textContent = `${data.emission.toFixed(2)} ${CONFIG.UNIT}`;
  
  const economyText = data.economy 
    ? `${data.economy.kg.toFixed(2)} kg (${data.economy.percent.toFixed(1)}%)` 
    : 'N/A';
  document.getElementById('results-economy').textContent = economyText;

  // Mostrar seção
  resultsSection.classList.remove('hidden');
  resultsSection.removeAttribute('aria-hidden');
}

/**
 * Exibe comparação entre todos os modos de transporte
 * 
 * @param {Array} comparisonData - Array retornado de Calculator.compareTransportModes()
 */
function showComparison(comparisonData) {
  const comparisonSection = document.getElementById('comparison');
  const tableBody = document.getElementById('comparison-table-body');

  const transportLabel = {
    bycicle: '🚲 Bicicleta',
    car: '🚗 Carro',
    bus: '🚌 Ônibus',
    truck: '🚚 Caminhão'
  };

  // Limpar tabela anterior
  tableBody.innerHTML = '';

  // Adicionar linha para cada modo
  comparisonData.forEach(item => {
    const row = document.createElement('tr');
    
    if (item.isBaseline) {
      row.classList.add('is-baseline');
    }

    row.innerHTML = `
      <td>
        <strong>${transportLabel[item.mode] || item.mode}</strong>
        ${item.isBaseline ? ' <span style="color: #F59E0B;">⭐ Baseline</span>' : ''}
      </td>
      <td>${item.emission.toFixed(2)} ${CONFIG.UNIT}</td>
      <td>${item.differenceKg.toFixed(2)} kg</td>
      <td>${item.differencePercent.toFixed(1)}%</td>
    `;

    tableBody.appendChild(row);
  });

  // Mostrar seção
  comparisonSection.classList.remove('hidden');
  comparisonSection.removeAttribute('aria-hidden');
}

/**
 * Exibe créditos de carbono necessários
 * 
 * @param {Object} data - Dados de créditos
 *   - emission: number (kg CO2)
 *   - credits: number (quantidade de créditos)
 *   - priceMin: number
 *   - priceAvg: number
 *   - priceMax: number
 */
function showCarbonCredits(data) {
  const creditsSection = document.getElementById('carbon-credits');

  // Preencher dados
  document.getElementById('credits-total-emission').textContent = `${data.emission.toFixed(2)} ${CONFIG.UNIT}`;
  document.getElementById('credits-quantity').textContent = `${data.credits.toFixed(4)} tCO2e`;
  document.getElementById('credits-price-min').textContent = `$${data.priceMin.toFixed(2)}`;
  document.getElementById('credits-price-avg').textContent = `$${data.priceAvg.toFixed(2)}`;
  document.getElementById('credits-price-max').textContent = `$${data.priceMax.toFixed(2)}`;

  // Mostrar seção
  creditsSection.classList.remove('hidden');
  creditsSection.removeAttribute('aria-hidden');
}

/**
 * Exibe mensagem de erro de forma amigável
 * 
 * @param {string} message - Mensagem de erro a exibir
 */
function showError(message) {
  const resultsSection = document.getElementById('results');
  const resultsContent = document.getElementById('results-content');

  resultsContent.innerHTML = `
    <div style="background-color: #FEF2F2; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #DC2626;">
      <p style="margin: 0; font-size: 0.9rem; color: #991B1B; font-weight: 500;">
        ❌ ${message}
      </p>
    </div>
  `;

  resultsSection.classList.remove('hidden');
  resultsSection.removeAttribute('aria-hidden');
}

/**
 * Alterna visibilidade das seções de resultado
 * Útil para limpar resultados anteriores
 */
function toggleHiddenSections() {
  const sections = [
    document.getElementById('results'),
    document.getElementById('comparison'),
    document.getElementById('carbon-credits')
  ];

  sections.forEach(section => {
    section.classList.add('hidden');
    section.setAttribute('aria-hidden', 'true');
  });
}

/**
 * Limpa o valor do campo de distância
 */
function clearDistance() {
  document.getElementById('distance').value = '';
}

/**
 * Habilita ou desabilita o campo de distância
 * 
 * @param {boolean} enabled - true para habilitar edição manual
 */
function setDistanceReadonly(enabled) {
  const distanceInput = document.getElementById('distance');
  distanceInput.readOnly = !enabled;
  
  if (!enabled) {
    distanceInput.value = '';
  }
}
