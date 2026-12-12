import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false saat render server & hydration, true sesudahnya. */
export const useIsClient = () => useSyncExternalStore(subscribe, () => true, () => false);
