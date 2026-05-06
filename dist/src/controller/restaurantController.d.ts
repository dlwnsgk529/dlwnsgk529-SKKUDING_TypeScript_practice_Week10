import { Request, Response } from 'express';
export declare const restaurantController: {
    getRestaurantList: (req: Request, res: Response) => void;
    getRestaurant: (req: Request, res: Response) => void;
    addRestaurant: (req: Request, res: Response) => void;
    deleteRestaurant: (req: Request, res: Response) => void;
    updateRestaurant: (req: Request, res: Response) => void;
};
