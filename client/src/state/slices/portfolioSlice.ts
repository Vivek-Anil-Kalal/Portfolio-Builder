// src/features/portfolio/portfolioSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MY_PORTFOLIO } from '../../data/myportfolio';

export interface Project {
  title: string;
  link: string;
  thumbnail: string;
  technologies: string[];
  _id: string;
}

export interface Portfolio {
  user: object;
  slug: string;
  yearsExperience: number;
  designation: string;
  about: string;
  toolsTechnologies: string[];
  projects: Project[];
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface PortfolioState {
  portfolio: Portfolio | null,
  loading: boolean;
  error: string | null;
}

const initialState: PortfolioState = {
  portfolio: MY_PORTFOLIO,
  loading: false,
  error: null,
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setPortfolio: (state, action: PayloadAction<Portfolio>) => {      
      state.portfolio = action.payload;
    },
    setLoading: (state) => {
      state.loading = true;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAll: (state) => {
      state.portfolio = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setPortfolio, setLoading, setError, clearAll } =
  portfolioSlice.actions;

export default portfolioSlice.reducer;