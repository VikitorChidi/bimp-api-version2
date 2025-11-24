import { BadRequestException, Injectable } from '@nestjs/common';
import { LoggerService } from '@common/logger/logger.service';
import { ConfigService } from '@nestjs/config';
import { I18nService } from 'nestjs-i18n';
import axios, { AxiosResponse } from 'axios';
import {
  PaystackCreateTransactionDto,
  PaystackCreateTransactionResponseDto,
  PaystackVerifyTransactionResponseDto, PaystackWebhookDto,
} from '@integration/paystack/dto/paystack.dto';
import {
  PAYSTACK_SUCCESS_STATUS,
  PAYSTACK_TRANSACTION_INI_URL,
  PAYSTACK_TRANSACTION_VERIFY_BASE_URL,
} from '@integration/paystack/constants';
import { PaymentStatus } from '@common/enumerations/payment_status.enum';

@Injectable()
export class PaystackService{
  private readonly paystackSecret: string;
  private readonly callbackUrl: string;

  constructor(
    private readonly logger: LoggerService,
    private readonly configService: ConfigService,
    private readonly i18n: I18nService,
  ) {
    this.logger.setContext(PaystackService.name);
    this.paystackSecret = this.configService.get<string>('keys.paystackSecret');
    this.callbackUrl = this.configService.get<string>('keys.paystackCallbackUrl');
  }

  /**
   * Initialize Paystack Transaction
   * @param transactionDto - Data required to create a Paystack transaction
   * @returns PaystackCreateTransactionResponseDto - Response from Paystack API
   */
  async initializeTransaction(transactionDto:PaystackCreateTransactionDto): Promise<PaystackCreateTransactionResponseDto> {
    // Attach callback URL if available
    if (this.callbackUrl) {
      transactionDto.callback_url = this.callbackUrl;
    }
    // Serialize the transaction data to JSON
    const payload = JSON.stringify(transactionDto);
    // Make the POST request to Paystack API
    let result: PaystackCreateTransactionResponseDto;

    try {
      const response = await axios.post<PaystackCreateTransactionResponseDto>(
        PAYSTACK_TRANSACTION_INI_URL,
        payload,
        {
          headers: {
            Authorization: `Bearer ${this.paystackSecret}`,
            'Content-Type': 'application/json',
          },
        },
      );

      result = response.data;
      return result;
    } catch (error) {
      this.logger.error(
        `Paystack Initialization Error: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(this.i18n.t('message.errors.payment_initialization_failed'));
    }
  }

  async verifyTransaction(reference: string): Promise<PaystackVerifyTransactionResponseDto> {
    const url = `${PAYSTACK_TRANSACTION_VERIFY_BASE_URL}/${reference}`;
    let response: AxiosResponse<PaystackVerifyTransactionResponseDto>;

    try {
      response = await axios.get<PaystackVerifyTransactionResponseDto>(url, {
        headers: {
          Authorization: `Bearer ${this.paystackSecret}`,
        },
      });
      return response.data;
    } catch (error) {
      this.logger.error(
        `Paystack Verification Error: ${error.message}`,
        error.stack,
      );
      throw new BadRequestException(this.i18n.t('message.errors.payment_verification_failed'));
    }
  }

  /**
   * Handle Paystack webhook events
   * Note: Signature is already validated by PaystackWebhookGuard
   * @param dto - Webhook payload from Paystack
   * @returns Object containing payment status and reference
   */
  async handlePaystackWebhook(dto: PaystackWebhookDto): Promise<{ success: boolean; reference?: string; status?: string; paymentStatus?: PaymentStatus }> {
    if (!dto.data || !dto.data.reference) {
      this.logger.warn('Webhook received without data or reference');
      return { success: false };
    }

    try {
      const transactionStatus = dto.data.status;
      const paymentConfirmed = transactionStatus === PAYSTACK_SUCCESS_STATUS;
      const paymentStatus = paymentConfirmed ? PaymentStatus.PAID : PaymentStatus.NOT_PAID;

      this.logger.log(`Webhook processed for reference ${dto.data.reference}: ${transactionStatus}`);

      return {
        success: true,
        reference: dto.data.reference,
        status: transactionStatus,
        paymentStatus,
      };
    } catch (error) {
      this.logger.error(
        `Error processing webhook for reference ${dto.data.reference}: ${error.message}`,
        error.stack,
      );
      return { success: false };
    }
  }
}
