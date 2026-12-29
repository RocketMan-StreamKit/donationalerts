import { DonationAlertsApi } from './api';
import {
  buildAuthServerSelectOptions,
  DEFAULT_API_SERVER,
  resolveApiServerUrl,
} from './constants';
import { buildLogoutLabel, formatAccountLabel, logoutFallback } from './locale';
import { mergeDonationAlertsParams } from './params';
import { STATUS_REASONS } from './status-reason';
import {
  startDonationAlertsTracking,
  stopDonationAlertsTracking,
} from './tracking';

/** True after a failed authorization, so the follow-up config regeneration keeps the error reason. */
let keepAuthErrorStatus = false;

/**
 * Clears saved credentials after a failed authorization and shows the reason in the status bar.
 * @param reason Localized reason shown in the status hover.
 * @example await clearDonationAlertsAuth(STATUS_REASONS.authExpired);
 */
const clearDonationAlertsAuth = (
  reason: (typeof STATUS_REASONS)[keyof typeof STATUS_REASONS]
) => {
  stopDonationAlertsTracking({ keepStatus: true });
  status.Update({ current: 'error', message: reason });
  keepAuthErrorStatus = true;
  return mergeDonationAlertsParams({
    access_token: '',
    refresh_token: '',
    token_expires_at: 0,
    user_name: '',
    user_id: 0,
  }).then(() => {
    DonationAlertsApi.accessToken = null;
    DonationAlertsApi.refreshToken = null;
    DonationAlertsApi.clearUserOAuthCache();
    RegenerateConfig();
  });
};

export const RegenerateConfig = () => {
  api.config.getParams().then(async params => {
    const access_token = params.access_token || '';
    const refresh_token = params.refresh_token || '';
    const api_server = resolveApiServerUrl(params.api_server);
    const token_expires_at =
      typeof params.token_expires_at === 'number' ? params.token_expires_at : 0;
    let user_name =
      typeof params.user_name === 'string' ? params.user_name : '';
    let user_id = typeof params.user_id === 'number' ? params.user_id : 0;

    DonationAlertsApi.setApiServer(api_server);
    DonationAlertsApi.accessToken = access_token || null;
    DonationAlertsApi.refreshToken = refresh_token || null;

    if (DonationAlertsApi.accessToken) {
      const ok = await DonationAlertsApi.ensureAccessToken(token_expires_at);
      if (!ok) {
        await clearDonationAlertsAuth(STATUS_REASONS.authExpired);
        return;
      }

      const user = await DonationAlertsApi.getUserOAuth(true);
      if (!user) {
        await clearDonationAlertsAuth(STATUS_REASONS.profileFailed);
        return;
      }

      if (user.name !== user_name || user.id !== user_id) {
        user_name = user.name;
        user_id = user.id;
        await mergeDonationAlertsParams({ user_name, user_id });
      }

      void startDonationAlertsTracking(user);
    } else {
      stopDonationAlertsTracking({ keepStatus: true });
      if (!keepAuthErrorStatus) {
        status.Update({
          current: 'offline',
          message: STATUS_REASONS.notAuthorized,
        });
      }
      keepAuthErrorStatus = false;
    }

    const fields: Parameters<typeof GenerateConfig>[0] = [];

    if (isDeveloperMode) {
      fields.push({
        key: 'api_server',
        type: 'select',
        default: DEFAULT_API_SERVER,
        options: buildAuthServerSelectOptions(isDeveloperMode),
        editor: {
          label: {
            en: 'API Server',
            ru: 'API сервер',
            uk: 'API сервер',
          },
          description: {
            en: 'Auth server URL (domain + port)',
            ru: 'URL сервера авторизации (домен + порт)',
            uk: 'URL сервера авторизації (домен + порт)',
          },
        },
      });
    }

    fields.push(
      {
        key: 'access_token',
        type: 'text',
        default: '',
      },
      {
        key: 'refresh_token',
        type: 'text',
        default: '',
      },
      {
        key: 'token_expires_at',
        type: 'number',
        default: 0,
      }
    );

    if (access_token) {
      const account = formatAccountLabel(user_name, user_id);
      fields.push({
        type: 'button',
        key: 'logout',
        event: 'donationalertsLogout',
        editor: {
          label: account ? buildLogoutLabel(account) : logoutFallback,
        },
      });
    } else {
      fields.push({
        type: 'button',
        key: 'login',
        event: 'donationalertsLogin',
        editor: {
          label: {
            en: 'Login via DonationAlerts',
            ru: 'Войти через DonationAlerts',
            uk: 'Увійти через DonationAlerts',
          },
        },
      });
    }

    GenerateConfig(fields);
  });
};
