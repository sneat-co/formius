import { Provider } from '@angular/core';
import { FORMIUS_SERVICE } from '@sneat/extension-formius-contract';
import { ListService } from './services';

// Registers the concrete ListService and binds it to the FORMIUS_SERVICE token so
// consumers depend only on the IFormiusService contract. Wired in at app bootstrap
// (consumers do not import this factory directly).
export function provideFormiusInternal(): Provider[] {
  return [ListService, { provide: FORMIUS_SERVICE, useExisting: ListService }];
}
