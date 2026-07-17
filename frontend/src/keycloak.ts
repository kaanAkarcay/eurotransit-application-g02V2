import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL || 'https://g02.cpo2026.it/auth',
  realm: 'eurotransit',
  clientId: 'frontend'
});

export default keycloak;