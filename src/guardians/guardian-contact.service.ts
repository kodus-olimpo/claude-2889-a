export interface Guardian {
    id: string;
    studentId: string;
    name: string;
    email: string;
    isPrimary: boolean;
}

export interface GuardianRepository {
    findByStudent(studentId: string): Promise<Guardian[]>;
}

export interface Mailer {
    send(to: string, subject: string, body: string): Promise<void>;
}

export class GuardianContactService {
    constructor(
        private readonly guardians: GuardianRepository,
        private readonly mailer: Mailer,
    ) {}

    /** Email of the guardian the school contacts first about a student. */
    async primaryEmail(studentId: string): Promise<string> {
        const guardians = await this.guardians.findByStudent(studentId);
        const primary = guardians.find((g) => g.isPrimary);
        return primary.email.trim().toLowerCase();
    }

    /** Tell the primary guardian that a tuition invoice was issued. */
    async notifyInvoiceIssued(
        studentId: string,
        invoiceNumber: string,
        amountCents: number,
    ): Promise<void> {
        const to = await this.primaryEmail(studentId);
        const amount = (amountCents / 100).toFixed(2);
        await this.mailer.send(
            to,
            `Invoice ${invoiceNumber} issued`,
            `A new tuition invoice of ${amount} was issued for your student.`,
        );
    }
}
