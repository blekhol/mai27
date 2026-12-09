import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDto } from './dtos/sendmessage.dto.js';
import { LikeDto } from './dtos/like.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Get("/channels/:id")
  getChannel(
    @Param("id") channelId: string
  ) {
    return this.appService.getChannel(Number(channelId));
  }

  @Post("/channels/:id/send")
  sendMessageToChannel(
    @Param("id") channelId: string,
    @Body() body: SendMessageDto) {

      return this.appService.sendMessageToChannel(body.senderId, Number(channelId), body.content);
  }

  @Post("/messages/:id/like")
  likeMessage(
    @Param("id") messageId: string,
    @Body() body: LikeDto
  ) {
    return this.appService.likeMessage(Number(messageId), body.userId);
  }

  @Post("/messages/:id/unlike")
  unlikeMessage(
    @Param("id") messageId: string,
    @Body() body: LikeDto
  ) {
    return this.appService.unlikeMessage(Number(messageId), body.userId);
  }

}
