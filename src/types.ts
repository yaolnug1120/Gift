export interface StudentProfile {
  name: string;
  birthday: string;
  birthTime: string;
  bloodType: string;
  palmImage?: string; // Base64
  mbti?: string;
  ikigai?: {
    love: string;
    goodAt: string;
    worldNeeds: string;
    paidFor: string;
  };
}

export interface Stage1Analysis {
  originalSetting: string;
  palmReading: string;
  careerQuadrants: string[];
}

export interface Stage2Analysis {
  mbtiCalibration: string;
  ikigaiMap: {
    mission: string;
    vocation: string;
    profession: string;
    passion: string;
  };
  actionBlueprint: {
    learningSuggestions: string;
    careerRecommendations: string[];
  };
}

export type AppStage = 'intro' | 'stage1' | 'stage1_report' | 'stage2' | 'final_report';
