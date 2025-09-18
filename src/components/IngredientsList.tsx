import { Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Ingredient } from '../types';

interface IngredientsListProps {
  ingredients: Ingredient[];
  onIngredientToggle: (ingredientId: string) => void;
  onFindRecipes: () => void;
}

export function IngredientsList({ 
  ingredients, 
  onIngredientToggle, 
  onFindRecipes 
}: IngredientsListProps) {
  const selectedCount = ingredients.filter(ing => ing.selected).length;

  if (ingredients.length === 0) {
    return null;
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>인식된 재료</span>
          <Badge variant="secondary">{selectedCount}개 선택됨</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2">
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.id}
              className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                ingredient.selected 
                  ? 'border-orange-200 bg-orange-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onIngredientToggle(ingredient.id)}
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    ingredient.selected
                      ? 'border-orange-500 bg-orange-500'
                      : 'border-gray-300 hover:border-orange-300'
                  }`}
                >
                  {ingredient.selected && (
                    <Check className="h-3 w-3 text-white" />
                  )}
                </button>
                <span className={`font-medium ${
                  ingredient.selected ? 'text-orange-900' : 'text-gray-900'
                }`}>
                  {ingredient.name}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {Math.round(ingredient.confidence * 100)}%
                </span>
                <Button
                  onClick={() => onIngredientToggle(ingredient.id)}
                  variant="ghost"
                  size="sm"
                  className="p-1 h-6 w-6"
                >
                  {ingredient.selected ? (
                    <X className="h-4 w-4 text-orange-600" />
                  ) : (
                    <Check className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {selectedCount > 0 && (
          <Button 
            onClick={onFindRecipes}
            className="w-full"
            size="lg"
          >
            선택한 재료로 레시피 찾기 ({selectedCount}개)
          </Button>
        )}
      </CardContent>
    </Card>
  );
}