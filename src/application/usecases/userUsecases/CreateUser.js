import { AppError } from '../../../domain/error/appError.js';
import { User } from '../../../domain/entities/User.js';

export class CreateUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(data) {
    if (!data.name || !data.email) {
      throw new AppError('Name and email are required', 400);
    }

    const isDuplicate = await this.userRepository.duplicateEmail(data.email);

    if (isDuplicate) {
      throw new AppError('Email already exists', 400);
    }

    const user = new User(data);

    return await this.userRepository.create(user);
  }
}