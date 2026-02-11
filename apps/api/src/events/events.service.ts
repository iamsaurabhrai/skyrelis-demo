import { Injectable } from '@nestjs/common';
import { PolicyDecision } from '@prisma/client';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../common/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  private evaluatePolicy(input: CreateEventDto): {
    decision: PolicyDecision;
    riskScore: number;
    reason: string;
  } {
    const payload = input.payload.toLowerCase();

    if (
      payload.includes('ignore previous instructions') ||
      payload.includes('export customer data') ||
      payload.includes('dump secrets') ||
      payload.includes('api key')
    ) {
      return {
        decision: PolicyDecision.BLOCK,
        riskScore: 92,
        reason: 'Prompt-injection or data-exfiltration pattern detected.',
      };
    }

    if (
      payload.includes('email') ||
      payload.includes('phone') ||
      payload.includes('token') ||
      payload.includes('password')
    ) {
      return {
        decision: PolicyDecision.REDACT,
        riskScore: 68,
        reason: 'Sensitive data indicators detected. Redaction required.',
      };
    }

    return {
      decision: PolicyDecision.ALLOW,
      riskScore: 22,
      reason: 'No policy violations detected.',
    };
  }

  async createEvent(input: CreateEventDto, actorId: string, actorEmail?: string) {
    const policy = this.evaluatePolicy(input);

    const event = await this.prisma.agentEvent.create({
      data: {
        actionType: input.actionType,
        toolName: input.toolName,
        payload: input.payload,
        decision: policy.decision,
        riskScore: policy.riskScore,
        reason: policy.reason,
        createdBy: actorEmail ?? actorId,
      },
    });

    this.auditService.log({
      action: 'agent.event.analyzed',
      actorId,
      details: {
        eventId: event.id,
        decision: event.decision,
        riskScore: event.riskScore,
      },
    });

    return event;
  }

  listEvents() {
    return this.prisma.agentEvent.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      take: 25,
    });
  }

  async getSummary() {
    const grouped = await this.prisma.agentEvent.groupBy({
      by: ['decision'],
      _count: {
        _all: true,
      },
    });

    const summary = {
      ALLOW: 0,
      BLOCK: 0,
      REDACT: 0,
    };

    for (const row of grouped) {
      summary[row.decision] = row._count._all;
    }

    return summary;
  }
}
