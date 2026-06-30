import { NgModule } from '@angular/core';
import {
  IFilllessAppStateService,
  FilllessAppStateService,
} from './fillless-app-state.service';

// Provides the template UI-state service. The concrete ListService is no longer
// provided here — it is bound to the FILLLESS_SERVICE contract token by
// provideFilllessInternal() at app bootstrap (the app is the composition root).
@NgModule({
  providers: [
    {
      provide: IFilllessAppStateService,
      useClass: FilllessAppStateService,
    },
  ],
})
export class FilllessCoreServicesModule {}
