import axios from 'axios';

const API_URL = 'https://opentdb.com/api.php';

export const fetchQuestions = async (amount = 10, category = '', difficulty = '', type = '') => {
  try {
    const response = await axios.get(API_URL, {
      params: {
        amount,
        category,
        difficulty,
        type,
      },
    });
    return response.data.results;
  } catch (error) {
    console.error('Error fetching questions:', error);
    return [];
  }
};
