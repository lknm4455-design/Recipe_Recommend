import { Camera, ChefHat } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-orange-500" />
            <h1 className="text-xl font-semibold text-gray-900">요리 추천</h1>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Camera className="h-4 w-4" />
            <span>사진으로 요리 찾기</span>
          </div>
        </div>
      </div>
    </header>
  );
}