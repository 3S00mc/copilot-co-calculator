/**
 * CONFIG - Constantes da aplicação
 * 
 * Centraliza todos os valores fixos e configurações da calculadora.
 */

const CONFIG = {
  // Fatores de emissão de CO2 por km (em kg CO2/km)
  // Baseado em dados reais de agências ambientais
  EMISSION_FACTORS: {
    bycicle: 0,          // Bicicleta: zero emissão
    car: 0.21,           // Carro: ~210g CO2 por km
    bus: 0.10,           // Ônibus: ~100g CO2 por km (distribuído entre passageiros)
    truck: 0.40          // Caminhão: ~400g CO2 por km
  },

  // Unidade de medida de emissão
  UNIT: 'kg CO2'
};
