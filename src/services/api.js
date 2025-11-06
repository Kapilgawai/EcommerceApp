import axios from 'axios';

const API_BASE_URL =
  'https://catalog-management-system-dev-ak3ogf6zeauc.a.run.app/cms/product/v2';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
    'x-internal-call': 'true',
  },
});

export const fetchProducts = async (
  page = 1,
  pageSize = 10,
  searchQuery = '',
) => {
  try {
    const requestBody = {
      page: String(page),
      pageSize: String(pageSize),
      sort: {creationDateSortOption: 'DESC'},
    };

    if (searchQuery) {
      requestBody.searchQuery = searchQuery;
    }

    const response = await apiClient.post('/filter/product', requestBody);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export default apiClient;
