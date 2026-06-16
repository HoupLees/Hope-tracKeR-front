import api from "./Config.js"

export const getAllBrands = async () => {
    try {
        const response = await api.get('/Brand');
        console.log(response.data);
        return response.data;
    } 
    catch (error) {
        console.error('Ошибка получения брендов:', error.message);
    }
}

export const getBrandById = async (id) => {
    try {
        const response = await api.get(`/Brand/${id}`);
        return response.data;
    } 
    catch (error) {
        console.error(`Ошибка получения бренда ${id}:`, error);
    }
};

export const createBrand = async (brand) => {
    try {
        const response = await api.post('/Brand', brand);
        return response.data;
    } 
    catch (error) {
        console.error('Ошибка создания бренда:', error);
    }
};

export const updateBrand = async (brand) => {
    try {
        await api.put(`/Brand/${brand.id}`, brand);
    } 
    catch (error) {
        console.error(`Ошибка обновления бренда ${brand.id}:`, error);
    }
};

export const removeBrand = async (id) => {
    try {
        await api.delete(`/Brand/${id}`);
    } 
    catch (error) {
        console.error(`Ошибка удаления бренда ${id}:`, error);
    }
};