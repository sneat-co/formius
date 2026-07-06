import { FORMIUS_SERVICE } from '@sneat/extension-formius-contract';
import { ListService } from './services';
import { provideFormiusInternal } from './provide-formius-internal';

describe('provideFormiusInternal', () => {
  it('provides ListService and binds it to FORMIUS_SERVICE', () => {
    const providers = provideFormiusInternal();
    expect(providers).toContain(ListService);
    expect(providers).toContainEqual({
      provide: FORMIUS_SERVICE,
      useExisting: ListService,
    });
  });
});
