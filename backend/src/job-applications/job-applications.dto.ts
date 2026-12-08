import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateJobApplicationDto {
	@IsString()
	@IsNotEmpty()
	@MaxLength(150)
	name: string;

	@IsEmail()
	email: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(20)
	phone: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(100)
	position: string;

	@IsOptional()
	@IsString()
	@MaxLength(2000)
	message?: string;
}
