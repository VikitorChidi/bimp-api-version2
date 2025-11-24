import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { LoggerService } from '@common/logger/logger.service';
import { I18nService } from 'nestjs-i18n';
import { PAYSTACK_WEBHOOK_SIGNATURE_KEY } from '@integration/paystack/constants';
import { PaystackWebhookDto } from '@integration/paystack/dto/paystack.dto';

@Injectable()
export class PaystackWebhookGuard implements CanActivate {
  private readonly secret: string;

  constructor(
    private readonly config: ConfigService,
    private readonly logger: LoggerService,
    private readonly i18n: I18nService,
  ) {
    this.logger.setContext(PaystackWebhookGuard.name);

    this.secret = this.config.get<string>('keys.paystackSecret');
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const http = context.switchToHttp();
    const request = http.getRequest();

    const body: PaystackWebhookDto = request.body;

    const signature = request.headers[PAYSTACK_WEBHOOK_SIGNATURE_KEY];
    if (!signature) {
      throw new UnauthorizedException(this.i18n.t('errors.no_signature'));
    }

    const hash = crypto.createHmac('sha512', this.secret).update(JSON.stringify(body)).digest('hex');

    const signatureBuffer = Buffer.from(signature);
    const hashBuffer = Buffer.from(hash);

    try {
      const isValid =
        signatureBuffer.length === hashBuffer.length && crypto.timingSafeEqual(signatureBuffer, hashBuffer);

      if (!isValid) {
        throw new UnauthorizedException(this.i18n.t('errors.invalid_signature'));
      }

      return true;
    } catch (error) {
      throw new UnauthorizedException(this.i18n.t('errors.invalid_signature'));
    }
  }
}
