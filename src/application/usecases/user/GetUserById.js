import { AppError } from '../../../domain/error/appError.js';

export class GetUserById {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    execute(id) {
        // Validate id is a positive integer
        const idNum = parseInt(id, 10);
        if (isNaN(idNum) || idNum <= 0) {
            throw new AppError('Invalid user ID', 400);
        }
        return this.userRepository.findById(idNum);
    }
}