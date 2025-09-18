import { Recipe, Ingredient } from '../types';

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    title: '김치찌개',
    description: '집에서 쉽게 만들 수 있는 얼큰한 김치찌개입니다. 돼지고기와 두부가 들어가 든든해요.',
    image: 'https://images.unsplash.com/photo-1595576359780-91004705b4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBjb29raW5nJTIwcmVjaXBlJTIwZm9vZHxlbnwxfHx8fDE3NTgxNzEyMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    cookTime: 30,
    servings: 2,
    difficulty: 'easy',
    rating: 4.5,
    matchedIngredients: 4,
    totalIngredients: 6,
    ingredients: [
      '김치 200g',
      '돼지고기 150g',
      '두부 1/2모',
      '양파 1/2개',
      '대파 1대',
      '고춧가루 1큰술'
    ],
    instructions: [
      '김치는 먹기 좋은 크기로 썰고, 돼지고기도 한입 크기로 썰어주세요.',
      '팬에 기름을 두르고 돼지고기를 먼저 볶아주세요.',
      '고기가 익으면 김치를 넣고 함께 볶아주세요.',
      '물 2컵을 넣고 끓여주세요.',
      '끓으면 두부와 양파를 넣고 10분간 더 끓여주세요.',
      '마지막에 대파를 넣고 간을 맞춰 완성합니다.'
    ]
  },
  {
    id: '2',
    title: '토마토 파스타',
    description: '신선한 토마토로 만든 이탈리안 파스타입니다. 바질과 올리브오일의 향이 일품이에요.',
    image: 'https://images.unsplash.com/photo-1751151497799-8b4057a2638e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGNvb2tpbmclMjByZWNpcGV8ZW58MXx8fHwxNzU4MTcxMjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    cookTime: 25,
    servings: 2,
    difficulty: 'medium',
    rating: 4.8,
    matchedIngredients: 3,
    totalIngredients: 7,
    ingredients: [
      '스파게티면 200g',
      '토마토 3개',
      '마늘 3쪽',
      '양파 1/2개',
      '올리브오일 3큰술',
      '바질잎 적당량',
      '파르메산 치즈 적당량'
    ],
    instructions: [
      '물을 끓여 스파게티면을 삶아주세요. (포장지 표기 시간보다 1분 적게)',
      '토마토는 끓는 물에 살짝 데쳐 껍질을 벗기고 다져주세요.',
      '마늘과 양파는 얇게 슬라이스해주세요.',
      '팬에 올리브오일을 두르고 마늘을 볶아 향을 내주세요.',
      '양파와 토마토를 넣고 소스가 될 때까지 끓여주세요.',
      '삶은 파스타와 파스타 삶은 물을 조금 넣고 섞어주세요.',
      '바질과 파르메산 치즈를 뿌려 완성합니다.'
    ]
  },
  {
    id: '3',
    title: '야채볶음',
    description: '색깔 고운 야채들을 볶은 건강한 요리입니다. 간단하지만 영양가득해요.',
    image: 'https://images.unsplash.com/photo-1665088127661-83aeff6104c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwaW5ncmVkaWVudHMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc1ODE3MTIxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    cookTime: 15,
    servings: 2,
    difficulty: 'easy',
    rating: 4.2,
    matchedIngredients: 5,
    totalIngredients: 5,
    ingredients: [
      '양배추 1/4통',
      '당근 1/2개',
      '양파 1개',
      '피망 1개',
      '식용유 2큰술'
    ],
    instructions: [
      '모든 야채를 먹기 좋은 크기로 썰어주세요.',
      '팬에 기름을 두르고 양파부터 볶아주세요.',
      '당근을 넣고 1분간 볶아주세요.',
      '피망과 양배추를 넣고 센 불에서 빠르게 볶아주세요.',
      '소금과 후추로 간을 맞춰 완성합니다.'
    ]
  }
];

export const mockIngredients: Ingredient[] = [
  { id: '1', name: '토마토', confidence: 0.92, selected: true },
  { id: '2', name: '양파', confidence: 0.87, selected: true },
  { id: '3', name: '마늘', confidence: 0.78, selected: false },
  { id: '4', name: '당근', confidence: 0.85, selected: true },
  { id: '5', name: '양배추', confidence: 0.76, selected: false },
  { id: '6', name: '피망', confidence: 0.81, selected: true }
];