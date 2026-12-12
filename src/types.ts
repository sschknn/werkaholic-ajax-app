export * from './types/v1/types';

// ViewState/ViewType leben in den UI-Konstanten; sie überschreiben bewusst
// die gleichnamigen (identischen) Definitionen aus types/v1/types.
export { ViewState } from './utils/constants';
export type { ViewType, PlatformType, SharePlatform } from './utils/constants';
