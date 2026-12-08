import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateBudgetDto {
	@IsString()
	@IsNotEmpty()
	@MaxLength(150)
	name: string;

	@IsEmail()
	email: string;

	@IsOptional()
	@IsString()
	@MaxLength(20)
	phone?: string;

	@IsOptional()
	@IsString()
	@MaxLength(150)
	company?: string;

	@IsOptional()
	@IsString()
	@MaxLength(100)
	serviceType?: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(2000)
	message: string;
}