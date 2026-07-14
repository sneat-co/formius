import { Route } from '@angular/router';
import {
  formiusRoutes,
  FormiusSpaceMenuComponent,
} from '@sneat/extension-formius';
import { SpaceComponentBaseParams } from '@sneat/space-components';

// Thin, formius-only space shell. It provides SpaceComponentBaseParams (which
// resolves the active space from the :spaceType/:spaceID route params) to all
// children, then mounts only Formius routes — unlike sneat-app's
// @sneat/space-pages, which bundles every extension. This keeps Formius
// decoupled while reusing the published @sneat/space-components context wiring.
export const formiusSpaceRoutes: Route[] = [
  {
    path: '',
    providers: [SpaceComponentBaseParams],
    children: [
      {
        // formius-specific side menu (space selector + the space's lists) instead
        // of the generic SpaceMenuComponent, which hardcodes every sneat-app
        // extension (Assets, Budget, Contacts, …) — none of which exist here.
        path: '',
        component: FormiusSpaceMenuComponent,
        outlet: 'menu',
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'lists',
      },
      ...formiusRoutes,
    ],
  },
];
