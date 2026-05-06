import fs from 'fs';
import path from 'path';

interface Restaurant {
    name: string;
    address: string;
    phone: string;
}

interface RestaurantData {
    restaurants: Restaurant[]; 
    // JSON을 객체로 변환할 때 키 이름 그대로 매핑
}

const filePath = path.join(__dirname, '../../../src/backend/data/restaurant.json');

// return restaurantData
const getData = (): RestaurantData => {
    const raw = fs.readFileSync(filePath, 'utf-8');  
    return JSON.parse(raw);
};

const saveData = (data: RestaurantData) : void => {
    fs.writeFileSync(filePath, JSON.stringify(data,null,2));
};

const getRestaurantList = (): RestaurantData => {
    return getData();
};

const getRestaurant = (restaurantName: string) : Restaurant[] => {
    let result = getData().restaurants;
    
    result = result.filter(r => r.name === restaurantName); 
    // typescript infers result as [], so return type must be []
    
    return result;
};

const addRestaurant = (newRestaurant: Restaurant) : Restaurant | null => { // can be obj or null
    const data = getData();
    if(data.restaurants.some(r=> r.name === newRestaurant.name)){
        return null;
    }

    data.restaurants.push(newRestaurant);
    saveData(data);

    return newRestaurant;
}

const deleteRestaurant = (restaurantName: string) : Restaurant[] | null => {
    const data = getData();
    const dataToDelete = data.restaurants.filter(r => r.name === restaurantName);

    if(dataToDelete.length === 0){
        return null;
    }

    data.restaurants = data.restaurants.filter( // typescript infer filter to givout []
        r => r.name !== restaurantName
    );

    saveData(data);
    return dataToDelete;
}

const updateRestaurant = (restaurantName: string, updateData: Restaurant): Restaurant | null => {
    const data = getData();
    const restaurant = data.restaurants.find(
        r => r.name === restaurantName
    );

    if(!restaurant){
        return null;
    }

    if(updateData.name !== null){
        restaurant.name = updateData.name;
    }
    if(updateData.address !== null){
        restaurant.address = updateData.address;
    }
    if(updateData.phone !== null){
        restaurant.phone = updateData.phone;
    }

    saveData(data);
    return restaurant;
}

export const restaurantService = {
    getRestaurantList,
    getRestaurant,
    addRestaurant,
    deleteRestaurant,
    updateRestaurant
}