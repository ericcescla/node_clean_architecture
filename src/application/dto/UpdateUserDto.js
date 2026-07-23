export class UpdateUserDto {
    constructor({ name, email } = {}) {
        this.name = name;
        this.email = email;
    }
}