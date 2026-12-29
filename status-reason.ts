/**
 * Localized status-bar reasons for the DonationAlerts addon.
 * Shown in the status bar hover (`status.Update({ message })`). Must never contain tokens or stack traces.
 */
export const STATUS_REASONS = {
  /** Access token expired and could not be refreshed. */
  authExpired: {
    en: 'Authorization expired. Re-authorize in the addon settings',
    ru: 'Авторизация слетела. Переавторизуйтесь в настройках аддона',
    uk: 'Авторизація злетіла. Авторизуйтесь знову в налаштуваннях аддона',
  },
  /** Profile request failed (revoked token, API error). */
  profileFailed: {
    en: 'Could not load the account. Re-authorize in the addon settings',
    ru: 'Не удалось получить аккаунт. Переавторизуйтесь в настройках аддона',
    uk: 'Не вдалося отримати акаунт. Авторизуйтесь знову в налаштуваннях аддона',
  },
  /** WebSocket (Centrifugo) connection failed on start. */
  connectFailed: {
    en: 'Could not connect to the DonationAlerts socket. Check your network',
    ru: 'Не удалось подключиться к сокету DonationAlerts. Проверьте сеть',
    uk: 'Не вдалося підключитися до сокета DonationAlerts. Перевірте мережу',
  },
  /** Centrifugo rejected the connection token. */
  socketRejected: {
    en: 'DonationAlerts rejected the connection. Re-authorize in the addon settings',
    ru: 'DonationAlerts отклонил подключение. Переавторизуйтесь в настройках аддона',
    uk: 'DonationAlerts відхилив підключення. Авторизуйтесь знову в налаштуваннях аддона',
  },
  /** No saved authorization. */
  notAuthorized: {
    en: 'Not authorized. Log in in the addon settings',
    ru: 'Не авторизован. Войдите в настройках аддона',
    uk: 'Не авторизовано. Увійдіть у налаштуваннях аддона',
  },
} as const;
