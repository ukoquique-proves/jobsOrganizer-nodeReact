import { Request, Response, NextFunction } from 'express';
import { container } from '../../lib/container.js';

const getResponseService = () => container.getResponseService();

export const createResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const responseService = getResponseService();
    const newResponse = await responseService.create(req.body);
    res.status(201).json(newResponse);
  } catch (err) {
    next(err);
  }
};

export const getResponsesByJob = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const responseService = getResponseService();
    const { jobId } = req.params;
    const responses = await responseService.getByJobId(jobId);
    res.json(responses);
  } catch (err) {
    next(err);
  }
};

export const deleteResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const responseService = getResponseService();
    const { id } = req.params;
    await responseService.delete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
