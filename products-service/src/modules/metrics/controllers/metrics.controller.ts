import { Controller, Get, Inject, Res } from '@nestjs/common';
import { Response } from 'express';
import { MetricsService } from '@modules/metrics/services';

@Controller('metrics')
export class MetricsController {
  @Inject()
  private readonly metricsService: MetricsService;

  @Get()
  public async index(@Res() res: Response): Promise<Response> {
    const metrics = await this.metricsService.getMetrics();

    res.setHeader('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');

    return res.send(metrics);
  }
}
