export class User {
    constructor({ id = null, name, email, hashedPassword, createdAt = null }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = hashedPassword;
        this.createdAt = createdAt;
    }
}