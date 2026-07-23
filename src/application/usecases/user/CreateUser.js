import { AppError } from '../../../domain/error/appError.js';
import { User } from '../../../domain/entities/User.js';
import bcrypt from 'bcryptjs';

export class CreateUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(data) {
    if (!data.name || !data.email || !data.password) {
      throw new AppError('Name, email and password are required', 400);
    }

    if (data.password.length < 8) {
      throw new AppError('Password must be at least 8 characters long', 400);
    }

    const isDuplicate = await this.userRepository.duplicateEmail(data.email);

    if (isDuplicate) {
      throw new AppError('Email already exists', 400);
    }

    const passwordHash = await bcrypt.hash(data.password, 12);

    const user = new User({
      name: data.name,
      email: data.email,
      passwordHash
    });

    return await this.userRepository.create(user);
  }
}
