import {
    CreateUser,
    GetUsers,
    GetUserById,
    UpdateUser,
    DeleteUser
} from '../../application/usecases/index.js';

export class UserController {
    constructor(repository) {
        this.createUser = new CreateUser(repository);
        this.getUsers = new GetUsers(repository);
        this.getUserById = new GetUserById(repository);
        this.updateUser = new UpdateUser(repository);
        this.deleteUser = new DeleteUser(repository);
    }


    create = async (req, res) => {
        if (!req.body.name || !req.body.email) return res.status(400).json({ error: 'Name and email are required' });
        const user = await this.createUser.execute(req.body);
        res.status(201).json(user);
    };


    getAll = async (req, res) => {
        res.json(await this.getUsers.execute());
    };


    getById = async (req, res) => {
        const user = await this.getUserById.execute(req.params.id);
        if (!user) return res.sendStatus(404);
        res.json(user);
    };


    update = async (req, res) => {
        const user = await this.updateUser.execute(req.params.id, req.body);
        res.json(user);
    };


    delete = async (req, res) => {
        const { name } = await this.getUserById.execute(req.params.id);
        await this.deleteUser.execute(req.params.id);
        res.json(`El usuario ${name} ha sido eliminado`).status(204);
    };
}