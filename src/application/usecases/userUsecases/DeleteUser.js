export class DeleteUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    execute(id) {
        return this.userRepository.delete(id);
    }
}