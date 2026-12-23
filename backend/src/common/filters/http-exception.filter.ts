import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();

		const isProduction = process.env.NODE_ENV === 'production';

		if (exception instanceof HttpException) {
			const status = exception.getStatus();
			const exResponse = exception.getResponse();

			// Em produção, não expõe mensagens internas de erro 500
			if (status >= 500 && isProduction) {
				response.status(status).json({
					statusCode: status,
					message: 'Erro interno do servidor',
				});
				return;
			}

			// Para erros 4xx, mantém a mensagem original (útil para validação)
			if (typeof exResponse === 'string') {
				response.status(status).json({
					statusCode: status,
					message: exResponse,
				});
			} else {
				response.status(status).json(exResponse);
			}
			return;
		}

		// Prisma: o registro a alterar ou apagar não existe
		if ((exception as { code?: string })?.code === 'P2025') {
			response.status(HttpStatus.NOT_FOUND).json({
				statusCode: HttpStatus.NOT_FOUND,
				message: 'Registro não encontrado',
			});
			return;
		}

		// Exceções não-HTTP (erros inesperados)
		const status = HttpStatus.INTERNAL_SERVER_ERROR;

		if (isProduction) {
			response.status(status).json({
				statusCode: status,
				message: 'Erro interno do servidor',
			});
		} else {
			// Em desenvolvimento, inclui detalhes para debugging
			const error = exception as Error;
			response.status(status).json({
				statusCode: status,
				message: error?.message || 'Erro interno do servidor',
				stack: error?.stack,
			});
		}
	}
}