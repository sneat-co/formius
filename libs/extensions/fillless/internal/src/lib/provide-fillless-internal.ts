import { Provider } from '@angular/core';
import { FILLLESS_SERVICE } from '@sneat/extension-fillless-contract';
import { ListService } from './services';

// Registers the concrete ListService and binds it to the FILLLESS_SERVICE token so
// consumers depend only on the IFilllessService contract. Wired in at app bootstrap
// (consumers do not import this factory directly).
export function provideFilllessInternal(): Provider[] {
  return [ListService, { provide: FILLLESS_SERVICE, useExisting: ListService }];
}
