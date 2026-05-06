"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const restaurantController_js_1 = require("../controller/restaurantController.js");
const router = express_1.default.Router();
router.get('/', restaurantController_js_1.restaurantController.getRestaurantList);
router.get('/search', restaurantController_js_1.restaurantController.getRestaurant);
router.post('/', restaurantController_js_1.restaurantController.addRestaurant);
router.delete('/delete', restaurantController_js_1.restaurantController.deleteRestaurant);
router.patch('/patch', restaurantController_js_1.restaurantController.updateRestaurant);
exports.default = router;
//# sourceMappingURL=restaurantRoutes.js.map