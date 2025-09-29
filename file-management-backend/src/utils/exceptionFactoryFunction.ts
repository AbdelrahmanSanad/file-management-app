import { HttpException, HttpStatus, ValidationError } from '@nestjs/common';

export function customExceptionFactory(errors: ValidationError[]) {
  const formatterError = errors.map((err) => {
    return { field: err.property, errors: err.constraints };
  });
  return new HttpException(
    {
      statusCode: HttpStatus.BAD_REQUEST,
      message: 'validation Error',
      errors: formatterError,
    },
    HttpStatus.BAD_REQUEST,
  );
}
