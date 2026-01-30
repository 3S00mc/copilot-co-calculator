/**
 * CALCULATOR - Funções puras de cálculo
 * 
 * Objeto global com métodos responsáveis por lógica matemática e validações.
 * Sem acesso a DOM, RoutesDB ou variáveis globais.
 */

const Calculator = {
  /**
   * Calcula a emissão total de CO2
   * 
   * @param {number} distanceKm - Distância em quilômetros
   * @param {number} emissionFactor - Fator de emissão (kg CO2 por km)
   * @returns {number} Emissão total em kg CO2
   */
  calculateEmission(distanceKm, emissionFactor) {
    return distanceKm * emissionFactor;
  },

  /**
   * Valida se a distância fornecida é válida
   * 
   * @param {any} distanceKm - Valor a ser validado
   * @returns {boolean} true se distância é número válido e maior que zero
   */
  validateDistance(distanceKm) {
    const distance = Number(distanceKm);
    return !isNaN(distance) && distance > 0;
  },

  /**
   * Compara emissões de CO2 entre todos os modos de transporte
   * 
   * Calcula emissões para cada modo, identifica o baseline (maior emissão),
   * e retorna array com diferenças absolutas e percentuais.
   * 
   * @param {number} distanceKm - Distância em quilômetros
   * @returns {Array} Array ordenado (menor impacto → maior impacto) com objetos:
   *   {
   *     mode: string (bycicle|car|bus|truck),
   *     emission: number (kg CO2),
   *     differenceKg: number (economia vs baseline),
   *     differencePercent: number (% economia vs baseline),
   *     isBaseline: boolean
   *   }
   */
  compareTransportModes(distanceKm) {
    // Validar distância
    if (!this.validateDistance(distanceKm)) {
      console.warn('compareTransportModes: distância inválida');
      return [];
    }

    // Passo 1: Calcular emissão para cada modo
    const comparisonData = [];
    
    Object.entries(CONFIG.EMISSION_FACTORS).forEach(([mode, factor]) => {
      const emission = this.calculateEmission(distanceKm, factor);
      
      comparisonData.push({
        mode,
        emission: Math.round(emission * 100) / 100, // Arredondar para 2 casas decimais
        factor
      });
    });

    // Passo 2: Identificar baseline (maior emissão)
    const baseline = comparisonData.reduce((max, current) => 
      current.emission > max.emission ? current : max
    );

    // Passo 3: Calcular diferenças absolutas e percentuais
    const result = comparisonData.map(item => {
      const isBaseline = item.mode === baseline.mode;
      
      // Se for baseline, diferença é zero
      const differenceKg = isBaseline 
        ? 0 
        : Math.round((baseline.emission - item.emission) * 100) / 100;
      
      const differencePercent = isBaseline
        ? 0
        : Math.round(((baseline.emission - item.emission) / baseline.emission) * 10000) / 100;

      return {
        mode: item.mode,
        emission: item.emission,
        differenceKg,
        differencePercent,
        isBaseline
      };
    });

    // Passo 4: Ordenar por emissão (menor impacto primeiro)
    result.sort((a, b) => a.emission - b.emission);

    return result;
  }
};

// Manter compatibilidade com funções standalone (para não quebrar app.js)
function calculateEmission(distanceKm, emissionFactor) {
  return Calculator.calculateEmission(distanceKm, emissionFactor);
}

function validateDistance(distanceKm) {
  return Calculator.validateDistance(distanceKm);
}
