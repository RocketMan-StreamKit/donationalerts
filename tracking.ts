import { DonationAlertsApi, type DonationAlertsUser } from './api';
import { DonationAlertsCentrifugoClient } from './centrifugo-client';
import { notifyConnectionStatus } from './status-notify';
import { STATUS_REASONS } from './status-reason';

let starting = false;
let refreshTimer: ReturnType<typeof setInterval> | null = null;
let centrifugoClient: DonationAlertsCentrifugoClient | null = null;

const REFRESH_CHECK_INTERVAL_MS = 5 * 60 * 1000;

export const startDonationAlertsTracking = async (user: DonationAlertsUser) => {
  if (starting || !DonationAlertsApi.accessToken) {
    return;
  }

  starting = true;
  stopDonationAlertsTracking();
  status.Update({ current: 'connecting', message: undefined });

  try {
    centrifugoClient = new DonationAlertsCentrifugoClient(user.id);
    await centrifugoClient.start();

    if (!refreshTimer) {
      refreshTimer = setInterval(() => {
        void (async () => {
          if (!DonationAlertsApi.accessToken) {
            return;
          }
          const params = await api.config.getParams<{
            token_expires_at?: number;
          }>();
          await DonationAlertsApi.ensureAccessToken(params.token_expires_at);
        })();
      }, REFRESH_CHECK_INTERVAL_MS);
    }

    status.Update({ current: 'online', message: undefined });
    notifyConnectionStatus('online');

    console.log(
      `[DonationAlerts] Tracking started for user ${user.id} (${user.name})`
    );
  } catch (error) {
    console.error('DonationAlerts tracking failed to start:', error);
    notifyConnectionStatus('error');
    stopDonationAlertsTracking({ notify: false, keepStatus: true });
    status.Update({ current: 'error', message: STATUS_REASONS.connectFailed });
  } finally {
    starting = false;
  }
};

/**
 * Stops DonationAlerts tracking and resets the connection.
 * @param options.notify Set `false` to skip the "disconnected" notification.
 * @param options.keepStatus Set `true` to keep the status already set by the caller (e.g. error with a reason).
 * @example stopDonationAlertsTracking({ notify: false, keepStatus: true });
 */
export const stopDonationAlertsTracking = (options?: {
  notify?: boolean;
  keepStatus?: boolean;
}) => {
  centrifugoClient?.stop();
  centrifugoClient = null;
  DonationAlertsApi.clearUserOAuthCache();
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
  if (!options?.keepStatus) {
    status.Update({ current: 'offline', message: undefined });
  }
  if (options?.notify !== false) {
    notifyConnectionStatus('offline');
  }
};
