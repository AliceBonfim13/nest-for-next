import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'nome precisa ser uma string' })
  @IsNotEmpty({ message: 'nome não pode estar vazio' })
  name: string | undefined;

  @IsNotEmpty({ message: 'email é obrigatório' })
  email!: string;

  @IsString({ message: 'senha precisa ser uma string' })
  @IsNotEmpty({ message: 'senha não pode estar vazio' })
  @MinLength(5, { message: 'senha deve ter no mínimo de 5 caracteres' })
  password!: string;
}
