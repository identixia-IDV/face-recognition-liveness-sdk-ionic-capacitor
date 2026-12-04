/* Binder adapter — the ONE file that differs between the Capacitor and
   Cordova apps. Capacitor imports the Capacitor plugin package. */
import Raw from '@identixia/facesdk-capacitor';

import type { FaceSdkApi } from './sdkApi';

export const IdentixiaFaceSdk = Raw as unknown as FaceSdkApi;
export default IdentixiaFaceSdk;

/** Resolves when the native layer is ready. Capacitor is ready immediately. */
export const platformReady = (): Promise<void> => Promise.resolve();
