export class UpdateUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    execute(id, data) {
        return this.userRepository.update(id, data);
    }
}