/**
 * RoutesDB - Base de dados de rotas brasileiras
 * 
 * Contém rotas entre cidades brasileiras com distâncias aproximadas.
 * Responsável por fornecer dados de distância entre origem e destino.
 */

const RoutesDB = {
  routes: [
    // Conexões Capital-Capital
    { origin: 'São Paulo, SP', destination: 'Rio de Janeiro, RJ', distanceKm: 430 },
    { origin: 'São Paulo, SP', destination: 'Brasília, DF', distanceKm: 1015 },
    { origin: 'São Paulo, SP', destination: 'Belo Horizonte, MG', distanceKm: 586 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Brasília, DF', distanceKm: 1148 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Belo Horizonte, MG', distanceKm: 525 },
    { origin: 'Belo Horizonte, MG', destination: 'Brasília, DF', distanceKm: 738 },
    { origin: 'Salvador, BA', destination: 'Recife, PE', distanceKm: 840 },
    { origin: 'Fortaleza, CE', destination: 'Recife, PE', distanceKm: 530 },
    { origin: 'Manaus, AM', destination: 'Belém, PA', distanceKm: 1420 },
    { origin: 'Curitiba, PR', destination: 'Porto Alegre, RS', distanceKm: 720 },

    // Rotas Regionais - Sudeste
    { origin: 'São Paulo, SP', destination: 'Campinas, SP', distanceKm: 95 },
    { origin: 'São Paulo, SP', destination: 'Santos, SP', distanceKm: 72 },
    { origin: 'São Paulo, SP', destination: 'Sorocaba, SP', distanceKm: 108 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Niterói, RJ', distanceKm: 13 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Cabo Frio, RJ', distanceKm: 160 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Nova Friburgo, RJ', distanceKm: 135 },
    { origin: 'Belo Horizonte, MG', destination: 'Ouro Preto, MG', distanceKm: 100 },
    { origin: 'Belo Horizonte, MG', destination: 'Poços de Caldas, MG', distanceKm: 320 },
    { origin: 'Belo Horizonte, MG', destination: 'Montes Claros, MG', distanceKm: 445 },

    // Rotas Regionais - Nordeste
    { origin: 'Salvador, BA', destination: 'Ilhéus, BA', distanceKm: 460 },
    { origin: 'Salvador, BA', destination: 'Feira de Santana, BA', distanceKm: 107 },
    { origin: 'Recife, PE', destination: 'Caruaru, PE', distanceKm: 135 },
    { origin: 'Fortaleza, CE', destination: 'Juazeiro do Norte, CE', distanceKm: 515 },
    { origin: 'Fortaleza, CE', destination: 'Sobral, CE', distanceKm: 235 },
    { origin: 'Natal, RN', destination: 'Mossoró, RN', distanceKm: 280 },
    { origin: 'São Luís, MA', destination: 'Imperatriz, MA', distanceKm: 634 },

    // Rotas Regionais - Norte
    { origin: 'Belém, PA', destination: 'Marabá, PA', distanceKm: 510 },
    { origin: 'Belém, PA', destination: 'Santarém, PA', distanceKm: 728 },
    { origin: 'Manaus, AM', destination: 'Itacoatiara, AM', distanceKm: 175 },
    { origin: 'Boa Vista, RR', destination: 'Manaus, AM', distanceKm: 792 },

    // Rotas Regionais - Centro-Oeste
    { origin: 'Brasília, DF', destination: 'Anápolis, GO', distanceKm: 135 },
    { origin: 'Brasília, DF', destination: 'Goiânia, GO', distanceKm: 210 },
    { origin: 'Cuiabá, MT', destination: 'Várzea Grande, MT', distanceKm: 30 },
    { origin: 'Campo Grande, MS', destination: 'Dourados, MS', distanceKm: 235 },

    // Rotas Regionais - Sul
    { origin: 'Curitiba, PR', destination: 'Londrina, PR', distanceKm: 330 },
    { origin: 'Curitiba, PR', destination: 'Maringá, PR', distanceKm: 405 },
    { origin: 'Porto Alegre, RS', destination: 'Pelotas, RS', distanceKm: 250 },
    { origin: 'Porto Alegre, RS', destination: 'Caxias do Sul, RS', distanceKm: 195 },
    { origin: 'Florianópolis, SC', destination: 'Blumenau, SC', distanceKm: 235 },
    { origin: 'Florianópolis, SC', destination: 'Joinville, SC', distanceKm: 310 },
  ],

  /**
   * Obtém lista de todas as cidades únicas, removidas duplicatas e ordenadas alfabeticamente
   * @returns {string[]} Array de nomes de cidades ordenados
   */
  getAllCities() {
    const cities = new Set();
    
    this.routes.forEach(route => {
      cities.add(route.origin);
      cities.add(route.destination);
    });

    return Array.from(cities).sort();
  },

  /**
   * Busca a distância entre duas cidades
   * Realiza busca bidirecional (A→B ou B→A)
   * 
   * @param {string} origin - Cidade de origem
   * @param {string} destination - Cidade de destino
   * @returns {number|null} Distância em km, ou null se não encontrada
   */
  findDistance(origin, destination) {
    // Normalizar entradas: trim e lowercase para comparação case-insensitive
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDestination = destination.trim().toLowerCase();

    // Buscar rota em ambas direções
    const route = this.routes.find(r => 
      (r.origin.toLowerCase() === normalizedOrigin && 
       r.destination.toLowerCase() === normalizedDestination) ||
      (r.origin.toLowerCase() === normalizedDestination && 
       r.destination.toLowerCase() === normalizedOrigin)
    );

    return route ? route.distanceKm : null;
  }
};
