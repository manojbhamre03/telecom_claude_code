const CONTEXT_TTL_MS = 30_000;

interface Context {
  accountId: string;
  establishedAt: number;
}

export class SalesforceContextExpiredError extends Error {
  constructor() {
    super('Salesforce context expired');
    this.name = 'SalesforceContextExpiredError';
  }
}

export class FakeSalesforceClient {
  private contexts = new Map<string, Context>();

  establishContext(accountId: string): void {
    this.contexts.set(accountId, { accountId, establishedAt: Date.now() });
  }

  private ensureValid(accountId: string): void {
    const ctx = this.contexts.get(accountId);
    if (!ctx || Date.now() - ctx.establishedAt > CONTEXT_TTL_MS) {
      this.contexts.delete(accountId);
      throw new SalesforceContextExpiredError();
    }
  }

  verifyAccount(accountId: string): boolean {
    this.ensureValid(accountId);
    return true;
  }
}

export const salesforceClient = new FakeSalesforceClient();
