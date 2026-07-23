import {
    CreateUser,
    GetUsers,
    GetUserById,
    UpdateUser,
    DeleteUser
} from '../../application/usecases/user/index.js';
import { CreateUserDto } from '../../application/dto/CreateUserDto.js';
import { UpdateUserDto } from '../../application/dto/UpdateUserDto.js';
import { AppError } from '../../domain/error/appError.js';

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
            const createUserDto = new CreateUserDto(req.body);
            const user = await this.createUser.execute(createUserDto);
            res.status(201).json(user);
        } catch (error) {
           next(error);
        }
    };


    getAll = async (req, res, next) => {
        try {
            const limit = parseInt(req.query.limit, 10);
            const offset = parseInt(req.query.offset, 10);
            const users = await this.getUsers.execute({ limit, offset });
            res.json(users);
        } catch (error) {
            next(error);
        }
    };


    getById = async (req, res, next) => {
        try {
            const user = await this.getUserById.execute(req.params.id);
            if (!user) {
                throw new AppError('User not found', 404);
            }
            res.json(user);
        } catch (error) {
            next(error);
        }

    };


    update = async (req, res, next) => {
        try {
            const updateUserDto = new UpdateUserDto(req.body);
            const user = await this.updateUser.execute(req.params.id, updateUserDto);
            if (!user) {
                throw new AppError('User not found', 404);
            }
            res.json(user);
        } catch (error) {
            next(error);
        }

    };


    delete = async (req, res, next) => {
        try {
            const deletedUser = await this.deleteUser.execute(req.params.id);
            res.status(200).json(deletedUser);
        } catch (error) {
            next(error);
        }
    };
}