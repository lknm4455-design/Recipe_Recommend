export interface Ingredient {
  id: string;
  name: string;
  confidence: number;
  selected: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  cookTime: number;
  servings: number;
  difficulty: 'easy' | 'medium' | 'hard';
  rating: number;
  ingredients: string[];
  instructions: string[];
  matchedIngredients: number;
  totalIngredients: number;
}

export type Difficulty = 'easy' | 'medium' | 'hard';