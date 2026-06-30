import { FILLLESS_SERVICE } from '@sneat/extension-fillless-contract';
import { ListService } from './services';
import { provideFilllessInternal } from './provide-fillless-internal';

describe('provideFilllessInternal', () => {
  it('provides ListService and binds it to FILLLESS_SERVICE', () => {
    const providers = provideFilllessInternal();
    expect(providers).toContain(ListService);
    expect(providers).toContainEqual({
      provide: FILLLESS_SERVICE,
      useExisting: ListService,
    });
  });
});
