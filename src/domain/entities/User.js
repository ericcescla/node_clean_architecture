export class User {
    constructor({ id = null, name, email, passwordHash = null, createdAt = null }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
        this.createdAt = createdAt;
    }
}
