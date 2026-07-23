import { AppError } from '../../../domain/error/appError.js';

export class DeleteUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    async execute(id) {
        const deletedUser = await this.userRepository.delete(id);
        if (!deletedUser) {
            throw new AppError('User not found', 404);
        }
        return deletedUser;
    }
}