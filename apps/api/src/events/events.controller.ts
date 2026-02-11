import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateEventDto } from './dto/create-event.dto';
import { EventsService } from './events.service';

type RequestUser = {
  sub?: string;
  email?: string;
};

type AuthedRequest = Request & {
  user?: RequestUser;
};

@Controller('events')
@UseGuards(JwtAuthGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  async list() {
    return this.eventsService.listEvents();
  }

  @Get('summary')
  async summary() {
    return this.eventsService.getSummary();
  }

  @Post()
  async analyzeEvent(@Body() dto: CreateEventDto, @Req() req: AuthedRequest) {
    const actorId = req.user?.sub ?? 'unknown';
    const actorEmail = req.user?.email;

    const event = await this.eventsService.createEvent(dto, actorId, actorEmail);

    return {
      message: `Policy decision: ${event.decision}`,
      event,
    };
  }
}
