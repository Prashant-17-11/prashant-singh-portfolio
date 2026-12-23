import { useSyncExternalStore } from "react";

const never = () => () => {};

/* False on the server, and so without JavaScript or before it arrives; true
   once React can answer clicks. */
export const useHydrated = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
