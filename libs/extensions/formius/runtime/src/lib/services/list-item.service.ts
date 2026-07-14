import { Injectable, inject } from '@angular/core';
import { SneatApiService } from '@sneat/api';
import { ErrorLogger, IErrorLogger } from '@sneat/core';

@Injectable()
export class ListItemService {
  private readonly errorLogger = inject<IErrorLogger>(ErrorLogger);
  private readonly sneatApiService = inject(SneatApiService);
}
