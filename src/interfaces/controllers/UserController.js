import {
    CreateUser,
    GetUsers,
    GetUserById,
    UpdateUser,
    DeleteUser
} from '../../application/usecases/userUsecases/index.js';

export class UserController {
    constructor(repository) {
        this.createUser = new CreateUser(repository);
        this.getUsers = new GetUsers(repository);
        this.getUserById = new GetUserById(repository);
        this.updateUser = new UpdateUser(repository);
        this.deleteUser = new DeleteUser(repository);
    }


    create = async (req, res, next) => {
        try {
            const user = await this.createUser.execute(req.body);
            res.status(201).json(user);
        } catch (error) {
           next(error);
        }
    };


    getAll = async (req, res, next) => {
        try {
        res.json(await this.getUsers.execute());
        } catch (error) {
            next(error);
        }
    };


    getById = async (req, res, next) => {
        try {
        const user = await this.getUserById.execute(req.params.id);
        res.json(user);
        } catch (error) {
            next(error);
        }

    };


    update = async (req, res, next) => {
        try {
        const user = await this.updateUser.execute(req.params.id, req.body);
        res.json(user);
        } catch (error) {
            next(error);
        }

    };


    delete = async (req, res, next) => {
        try {
            const { name } = await this.getUserById.execute(req.params.id);
            await this.deleteUser.execute(req.params.id);
            res.json(`El usuario ${name} ha sido eliminado`).status(204);
        } catch (error) {
            next(error);
        }
    };
}