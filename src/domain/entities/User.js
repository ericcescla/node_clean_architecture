export class User {
    constructor({ id = null, name, email, createdAt = null }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.createdAt = createdAt;
    }
}