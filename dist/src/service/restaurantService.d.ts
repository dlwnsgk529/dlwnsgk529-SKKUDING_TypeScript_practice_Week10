interface Restaurant {
    name: string;
    address: string;
    phone: string;
}
interface RestaurantData {
    restaurants: Restaurant[];
}
export declare const restaurantService: {
    getRestaurantList: () => RestaurantData;
    getRestaurant: (restaurantName: string) => Restaurant[];
    addRestaurant: (newRestaurant: Restaurant) => Restaurant | null;
    deleteRestaurant: (restaurantName: string) => Restaurant[] | null;
    updateRestaurant: (restaurantName: string, updateData: Restaurant) => Restaurant | null;
};
export {};
