import { NgModule } from '@angular/core';
import {
  IFormiusAppStateService,
  FormiusAppStateService,
} from './formius-app-state.service';

// Provides the Formius UI-state service. The concrete ListService is no longer
// provided here — it is bound to the FORMIUS_SERVICE contract token by
// provideFormius() at app bootstrap (the app is the composition root).
@NgModule({
  providers: [
    {
      provide: IFormiusAppStateService,
      useClass: FormiusAppStateService,
    },
  ],
})
export class FormiusCoreServicesModule {}
