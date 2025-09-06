import { inject } from "@angular/core";
import { LoadingService } from "../../services/loading/loading.service";
import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { finalize } from "rxjs";

export function loadingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const loading = inject(LoadingService);

  loading.show();

  return next(req).pipe(finalize(() => loading.hide()));
};
