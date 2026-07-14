// Main entry point for Formius.
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {
  getStandardSneatProviders,
  provideAppInfo,
  provideRolesByType,
} from '@sneat/app';
import type { SneatApp } from '@sneat/core';
import { authRoutes } from '@sneat/auth-ui';
import { provideFormius } from '@sneat/extension-formius';
import { App } from './app/app';
import { appRoutes } from './app/app.routes';
import { formiusAppEnvironmentConfig } from './environments/environment';
import { registerIonicons } from './register-ionicons';

bootstrapApplication(App, {
  providers: [
    ...getStandardSneatProviders(formiusAppEnvironmentConfig),
    ...provideFormius(),
    // `as SneatApp`: the Formius appId isn't in @sneat/core's
    // SneatApp union yet. Remove the cast once @sneat/core allows any string
    // (or once the app id is registered).
    provideAppInfo({ appId: 'formius' as SneatApp, appTitle: 'Formius.app' }),
    provideRouter([...appRoutes, ...authRoutes]),
    provideRolesByType(undefined),
  ],
}).catch((err) => console.error(err));

registerIonicons();
