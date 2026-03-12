import { Request, Response } from 'express';
import { LoginUseCase } from '../../useCases/auth/LoginUseCase';

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const loginUseCase = new LoginUseCase();
      const result = await loginUseCase.execute(req.body);
      res.status(200).json(result);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          error: 'Datos inválidos', 
          details: error.errors 
        });
      } else {
        res.status(500).json({ error: error.message });
      }
    }
  }
}

