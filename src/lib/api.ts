import { Ingredient } from '../types';
import { mockIngredients } from './mockData';

// 모킹 함수: 실제로는 AI 이미지 분석 API를 호출해야 함
export const analyzeImageIngredients = (imageUrl: string): Promise<Ingredient[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockIngredients);
    }, 2000);
  });
};

// 실제 구현 시 사용할 수 있는 API 함수 예시
export const analyzeImageIngredientsReal = async (imageFile: File): Promise<Ingredient[]> => {
  // 실제 구현 시에는 다음과 같은 형태로 구현
  const formData = new FormData();
  formData.append('image', imageFile);
  
  try {
    const response = await fetch('/api/analyze-ingredients', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('이미지 분석에 실패했습니다');
    }
    
    const data = await response.json();
    return data.ingredients;
  } catch (error) {
    console.error('재료 분석 실패:', error);
    throw error;
  }
};