import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { AppService, CreateSmsEventDto } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  // 앱 → 서버 (Sender가 보내는 JSON 받는 곳)
  @Post('sms-events')
  async receiveSms(@Body() dto: CreateSmsEventDto) {
    const saved = await this.appService.createSmsEvent(dto);
    return { success: true, id: saved.id };
  }

  // 웹 → 서버 (조회)
  @Get('sms-events')
  async listSms(
    @Query('chatId') chatId?: string,
    @Query('keyword') keyword?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    const list = await this.appService.getSmsEvents({
      chatId,
      keyword,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    });

    return { success: true, data: list };
  }

  @Post('test-post-empty')
  testPostEmpty(@Req() req: any) {
    return {
      ok: true,
      method: 'POST',
      contentType: req.headers['content-type'] ?? null,
    };
  }

  // POST - JSON body
  @Post('test-post-json')
  testPostJson(@Req() req: any, @Body() body: any) {
    return {
      ok: true,
      method: 'POST',
      contentType: req.headers['content-type'] ?? null,
      body,
    };
  }
}
