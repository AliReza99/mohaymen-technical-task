import { create, type StateCreator, type StoreApi, type UseBoundStore } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { shared } from 'use-broadcast-ts';

type CommonOptions<S, TActions> = {
  store: S;
  actions?: (set: StoreApi<S>['setState'], get: StoreApi<S>['getState']) => TActions;
  persist?:
    | {
        type: 'local';
        name: string;
      }
    | {
        type: 'session';
        name: string;
      };
};

export function createStore<S, TActions extends Record<string, (...args: any[]) => any>>(
  params: (
    | {
        enableTabsStateSharing?: false;
        name?: string;
      }
    | {
        enableTabsStateSharing: true;
        name: string;
      }
  ) &
    CommonOptions<S, TActions>
) {
  const persistOption = params.persist;

  const useStore = (() => {
    let fn: StateCreator<S, [], []> = () => params.store;

    if (params.enableTabsStateSharing) {
      fn = shared<any>(fn, {
        name: params.name,
      });
    }

    if (!persistOption) {
      return create<S>(fn);
    }
    if (persistOption.type === 'local') {
      return create<S>()(
        persist(fn, {
          name: persistOption.name,
          storage: createJSONStorage(() => localStorage),
        })
      );
    }
    if (persistOption.type === 'session') {
      return create<S>()(
        persist(fn, {
          name: persistOption.name,
          storage: createJSONStorage(() => sessionStorage),
        })
      );
    }
    throw new Error('Persist type not found');
  })();

  const actions = params.actions?.(useStore.setState, useStore.getState) ?? ({} as TActions);

  type StoreType = UseBoundStore<StoreApi<S>> & { actions: TActions };

  (useStore as StoreType).actions = actions;

  return useStore as StoreType;
}
