import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: () => void) {


    console.log('Request received at:', new Date().toISOString());
    console.log('Request URL:', req.url);
    console.log('Request Body:', req.body);
    console.log('Request Params:', req.params);
    console.log('Request Query:', req.query);
    console.log('Request Method:', req.method);
    console.log('Request Headers:', req.headers);
    console.log('Request IP:', req.ip);

    next();
  }
}



