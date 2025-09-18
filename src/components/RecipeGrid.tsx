import { RecipeCard } from './RecipeCard';
import { Recipe } from '../types';

interface RecipeGridProps {
  recipes: Recipe[];
  onViewRecipe: (recipe: Recipe) => void;
  isLoading?: boolean;
}

export function RecipeGrid({ recipes, onViewRecipe, isLoading }: RecipeGridProps) {
  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-64 mb-4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto text-center py-12">
        <div className="space-y-4">
          <div className="text-6xl">🍳</div>
          <h3 className="text-xl font-medium text-gray-900">
            아직 레시피가 없습니다
          </h3>
          <p className="text-gray-600">
            식재료 사진을 업로드하고 재료를 선택하여 맞춤 레시피를 찾아보세요!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          추천 레시피
        </h2>
        <p className="text-gray-600">
          선택한 재료로 만들 수 있는 {recipes.length}개의 레시피를 찾았습니다
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onViewRecipe={onViewRecipe}
          />
        ))}
      </div>
    </div>
  );
}