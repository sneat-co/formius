import { FORMIUS_SERVICE } from '@sneat/extension-formius-contract';
import { ListService } from './services';
import { provideFormius } from './provide-formius';

describe('provideFormius', () => {
  it('provides ListService and binds it to FORMIUS_SERVICE', () => {
    const providers = provideFormius();
    expect(providers).toContain(ListService);
    expect(providers).toContainEqual({
      provide: FORMIUS_SERVICE,
      useExisting: ListService,
    });
  });
});
