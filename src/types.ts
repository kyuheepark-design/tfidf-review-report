
export interface KeywordData {
  word: string;
  score: number;
}

export interface ProductAnalysis {
  id: string;
  name: string;
  icon: string;
  keywords: KeywordData[];
  insight: string;
}

export type Category = 'Quality' | 'Delivery' | 'Price' | 'Brand' | 'General' | 'Product';

export interface CategorizedKeyword extends KeywordData {
  category: Category;
}
