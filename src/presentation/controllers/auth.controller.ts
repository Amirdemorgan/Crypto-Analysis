import { Controller, Post, Body } from '@nestjs/common';
import { RegisterUseCase } from '../../application/use-cases/register.usecase';
import { LoginUseCase } from '../../application/use-cases/login.usecase';
import { RegisterDto, LoginDto } from '../../application/dtos/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly register: RegisterUseCase,
    private readonly login: LoginUseCase,
  ) {}

  @Post('register')
  registerUser(@Body() dto: RegisterDto) {
    return this.register.execute(dto.email, dto.password);
  }

  @Post('login')
  loginUser(@Body() dto: LoginDto) {
    return this.login.execute(dto.email, dto.password);
  }
}
