import { Login } from '../../application/usecases/auth/login.js';
import { LoginDto } from '../../application/dto/LoginDto.js';

const cookieName = 'accessToken';

const getBaseCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
});

const getCookieOptions = () => ({
    ...getBaseCookieOptions(),
    maxAge: Number(process.env.JWT_COOKIE_MAX_AGE) || 60 * 60 * 1000
});

export class AuthController {
    constructor(repository) {
        this.loginUser = new Login(repository);
    }

    login = async (req, res, next) => {
        try {
            const loginDto = new LoginDto(req.body);
            const { token, user } = await this.loginUser.execute(loginDto);

            res
                .cookie(cookieName, token, getCookieOptions())
                .status(200)
                .json({
                    message: 'Login successful',
                    user
                });
        } catch (error) {
            next(error);
        }
    };

    logout = (req, res) => {
        res
            .clearCookie(cookieName, getBaseCookieOptions())
            .status(200)
            .json({ message: 'Logout successful' });
    };
}
