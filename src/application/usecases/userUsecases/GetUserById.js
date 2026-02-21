export class GetUserById {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    execute(id) {
        return this.userRepository.findById(id);
    }
}