import { cache } from "react";
import type { BackofficeRepository } from "@/modules/backoffice/domain/backoffice.repository";
import { MockBackofficeRepository } from "@/modules/backoffice/infrastructure/mock/mock-backoffice-repository";

export const getBackofficeRepository = cache((): BackofficeRepository => {
  return new MockBackofficeRepository();
});
