import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  log(event: { action: string; actorId: string; details?: Record<string, unknown> }) {
    this.logger.log(
      JSON.stringify({
        eventType: 'audit',
        action: event.action,
        actorId: event.actorId,
        details: event.details ?? {},
        createdAt: new Date().toISOString(),
      }),
    );
  }
}
