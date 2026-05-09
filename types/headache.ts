export interface HeadacheEntry {
  id: string;
  date: Date;
  intensity: number; // 1-10
  duration: number; // hours
  location: string;
  triggers: string[];
  symptoms: string[];
  medications: string[];
  notes: string;
  reliefStartTime?: Date;
  reliefEndTime?: Date;
}

export interface HeadacheStats {
  totalHeadaches: number;
  averageIntensity: number;
  averageDuration: number;
  commonLocations: string[];
  commonTriggers: string[];
  commonSymptoms: string[];
}