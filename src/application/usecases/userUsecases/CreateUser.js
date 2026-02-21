export class CreateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    
    execute(data) {
        return this.userRepository.create(data);
    }
}