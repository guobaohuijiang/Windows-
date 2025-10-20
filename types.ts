import React from 'react';

export interface SolutionStep {
  title: string;
  description:string;
  code?: string;
  language?: string;
}

export interface Problem {
  title: string;
  description: string;
  solutions: SolutionStep[];
}

export interface Guide {
  id: string;
  name: string;
  // FIX: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'".
  icon: React.ReactElement;
  description: string;
  installation: {
    title: string;
    steps: SolutionStep[];
  };
  verification: SolutionStep[];
  problems: Problem[];
}
