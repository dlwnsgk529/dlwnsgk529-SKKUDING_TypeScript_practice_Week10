"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restaurantController = void 0;
const restaurantService_js_1 = require("../service/restaurantService.js");
const getRestaurantList = (req, res) => {
    try {
        const result = restaurantService_js_1.restaurantService.getRestaurantList();
        res.status(200).json({
            success: true,
            data: result
        });
    }
    catch (error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
};
const getRestaurant = (req, res) => {
    try {
        const { restaurantName } = req.query;
        const result = restaurantService_js_1.restaurantService.getRestaurant(restaurantName);
        if (result.length === 0) {
            res.status(404).json({
                "error": "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success: true,
            data: result
        });
    }
    catch (error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
};
const addRestaurant = (req, res) => {
    const result = restaurantService_js_1.restaurantService.addRestaurant(req.body);
    try {
        if (result === null) {
            res.status(409).json({
                "error": "이미 해당 맛집 정보가 존재합니다."
            });
        }
        res.status(201).json({
            success: true,
            data: result
        });
    }
    catch (error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
};
const deleteRestaurant = (req, res) => {
    const { restaurantName } = req.query;
    const result = restaurantService_js_1.restaurantService.deleteRestaurant(restaurantName);
    try {
        if (result === null) {
            res.status(404).json({
                "error": "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success: true,
            data: result
        });
    }
    catch (error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
};
const updateRestaurant = (req, res) => {
    const { restaurantName } = req.query;
    const updateData = req.body;
    const result = restaurantService_js_1.restaurantService.updateRestaurant(restaurantName, updateData);
    try {
        if (result === null) {
            res.status(404).json({
                error: "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success: true,
            data: result
        });
    }
    catch (error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
};
exports.restaurantController = {
    getRestaurantList,
    getRestaurant,
    addRestaurant,
    deleteRestaurant,
    updateRestaurant
};
//# sourceMappingURL=restaurantController.js.map