import{ Request, Response } from 'express'; 
// express에서 제공하는 req, res 객체의 타입

import {restaurantService} from '../service/restaurantService.js';

// 전체 맛집 목록 반환
const getRestaurantList = (req: Request, res: Response): void => {
    try {
        const result = restaurantService.getRestaurantList();
        res.status(200).json({
            success : true,
            data: result
        });
    } catch (error) {
        res.status(500).json({ 
            error : "서버 오류" 
        });
    }
};

// 특정 맛집 정보 반환
const getRestaurant = (req: Request, res: Response): void => {
    try {
        const {restaurantName} = req.query as {restaurantName : string}; // restaurantName을 string으로 타입 정의. as 사용
        const result = restaurantService.getRestaurant(restaurantName);

        if(result.length === 0){
            res.status(404).json({
                "error" : "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success : true,
            data : result
        });
    } catch (error) {
        res.status(500).json({
            error : "서버 오류"
        });
    }
};

const addRestaurant = (req: Request, res: Response): void => {
    const result = restaurantService.addRestaurant(req.body);
    try {
        if(result === null){
            res.status(409).json({
                "error" : "이미 해당 맛집 정보가 존재합니다."
            });
        }
        res.status(201).json({
            success : true,
            data : result
        });
    } catch(error) {
        res.status(500).json({
            error : "서버 오류"
        })
    }
    
};

const deleteRestaurant = (req: Request, res: Response): void => {
    const {restaurantName} = req.query as {restaurantName : string}; 
    // restaurantName을 string으로 타입 정의
    // TypeScript가 req.query 객체를 string | string[] | ParsedQs | ParsedQs[] | undefined로 추론함
    // 그래서 안에 있는 속성을 string으로 정의
    const result = restaurantService.deleteRestaurant( restaurantName );

    try {
        if(result === null){
            res.status(404).json({
                "error" : "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success : true,
            data : result
        });
    } catch(error){
        res.status(500).json({
            error : "서버 오류"
        })
    }
};

const updateRestaurant = (req: Request, res: Response): void => {
    const {restaurantName} = req.query as {restaurantName: string};
    const updateData = req.body;
    const result = restaurantService.updateRestaurant(restaurantName, updateData);

    try {
        if(result === null){
            res.status(404).json({
                error: "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success: true,
            data : result
        });
    } catch(error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
    

}

export const restaurantController = {
    getRestaurantList,
    getRestaurant,
    addRestaurant,
    deleteRestaurant,
    updateRestaurant
};