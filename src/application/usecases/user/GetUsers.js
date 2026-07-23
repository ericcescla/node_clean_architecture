export class GetUsers {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }


    execute({ limit, offset } = {}) {
        return this.userRepository.findAll({ limit, offset });
    }
}