/**
 * Typed mock mutation services — Firebase-ready interfaces, no Firestore writes.
 * Safe for client components (preview mode). Swap implementations later for Cloud Functions.
 */

export type MutationResult = { ok: true; id: string };

async function delay(ms = 250) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export const mockEmployeeService = {
  async createEmployee(input: Record<string, string>): Promise<MutationResult> {
    await delay();
    if (!input.fullName?.trim()) {
      throw new Error("Full name is required.");
    }
    return { ok: true, id: `EMP-${Date.now().toString().slice(-4)}` };
  },
};

export const mockSoilService = {
  async assignEmployee(bookingId: string, _employeeId?: string): Promise<MutationResult> {
    await delay();
    void _employeeId;
    return { ok: true, id: bookingId };
  },
  async createTask(input: Record<string, string>): Promise<MutationResult> {
    await delay();
    if (!input.farmer?.trim()) throw new Error("Farmer is required.");
    return { ok: true, id: `ST-${Date.now().toString().slice(-4)}` };
  },
  async pushReport(_bookingId: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: _bookingId };
  },
  async cancelRequest(_bookingId: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: _bookingId };
  },
};

export const mockLandService = {
  async approveListing(_id: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: _id };
  },
  async rejectListing(id: string, reason?: string): Promise<MutationResult> {
    await delay();
    void reason;
    return { ok: true, id };
  },
  async markActive(_id: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: _id };
  },
};

export const mockDataService = {
  async saveEntity(kind: string, input: Record<string, string>): Promise<MutationResult> {
    await delay();
    if (!input.name?.trim() && !input.title?.trim()) {
      throw new Error("Name is required.");
    }
    return { ok: true, id: `${kind}-${Date.now().toString().slice(-4)}` };
  },
  async disableEntity(id: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id };
  },
};

export const mockUserService = {
  async blockUser(_uid: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: _uid };
  },
};

export const mockPaymentService = {
  async retryPayment(invoiceId: string): Promise<MutationResult> {
    await delay();
    return { ok: true, id: invoiceId };
  },
};
