export interface ModelMetric {
  id: string;
  name: string;
  short: string;
  inputs: string | number;
  family: string;
  val_mae: number;
  val_rmse: number;
  val_r2: number;
  test_mae: number;
  test_rmse: number;
  test_r2: number;
  w10: number;
  w20: number;
  phm: number;
  bias: number;
  is_proposed?: boolean;
}

export interface SensorMetadata {
  id: string;
  name: string;
  desc: string;
  unit: string;
  component: 'FAN' | 'LPC' | 'HPC' | 'CC' | 'HPT' | 'LPT' | 'NOZ';
  variance: number;
  retained: boolean;
  min: number;
  max: number;
  trend: string;
}

export interface EngineRecord {
  id: number;
  max_cycle: number;
  actual_rul: number;
  total_lifetime: number;
  predicted_rul: number;
  error: number;
  abs_error: number;
  within_10: boolean;
  within_20: boolean;
  degradation_stage: 'Critical Wearout' | 'Accelerated Wear' | 'Nominal Degradation' | 'Early Life / Nominal';
  stage_desc: string;
  current_sensors: Record<string, number>;
  predictions: Record<string, number>;
  history: Array<{
    cycle: number;
    [key: string]: number;
  }>;
}

export interface EnsembleWeight {
  model: string;
  key: string;
  weight: number;
  share: number;
  role: string;
}

export interface FoldMaeItem {
  fold: string;
  weighted: number;
  lgbm_roll: number;
  xgb_roll: number;
  et_roll: number;
  xgb_15: number;
  stacking: number;
}

export interface BucketMaeItem {
  bucket: string;
  range: string;
  count: number;
  weighted: number;
  lgbm_roll: number;
  xgb_15: number;
  desc: string;
}

export interface AblationItem {
  stage: string;
  xgboost: number;
  lightgbm: number;
  xgb_w20: number;
  desc: string;
}

export interface DecisionMatrixOutcome {
  tp: number;
  fp: number;
  tn: number;
  fn: number;
  precision: number;
  recall: number;
  specificity: number;
  accuracy: number;
  f1: number;
  false_alarm_rate?: number;
}

export interface PrecisionMatricesData {
  error_covariance: {
    models: string[];
    matrix: number[][];
    std_devs: number[];
    correlation: number[][];
  };
  error_precision: {
    models: string[];
    matrix: number[][];
    diagonal: number[];
    partial_correlation: number[][];
    condition_number: number;
    eigenvalues: number[];
  };
  decision_matrix: {
    [threshold: string]: {
      [modelKey: string]: DecisionMatrixOutcome;
    };
  };
}

export interface TurbofanDataset {
  summary: {
    project_title: string;
    sub_title: string;
    author: string;
    advisor: string;
    institution: string;
    test_engines_count: number;
    train_engines_count: number;
    train_records: number;
    test_records: number;
    mean_lifetime: number;
    lifetime_range: [number, number];
    variance_threshold: string;
    retained_sensors_count: number;
    dropped_sensors_count: number;
    baseline_features: number;
    history_features: number;
    target_cap: number;
    test_mae: number;
    test_rmse: number;
    test_r2: number;
    within_10_pct: number;
    within_20_pct: number;
    nasa_phm_score: number;
    paired_bootstrap_ci: [number, number];
  };
  models: ModelMetric[];
  engines: EngineRecord[];
  sensor_metadata: SensorMetadata[];
  ensemble_weights: EnsembleWeight[];
  fold_mae: FoldMaeItem[];
  bucket_mae: BucketMaeItem[];
  ablation_data: AblationItem[];
  precision_matrices: PrecisionMatricesData;
}

export type ViewTab =
  | 'overview'
  | 'monitoring'
  | 'prediction'
  | 'sensors'
  | 'performance'
  | 'comparison'
  | 'methodology'
  | 'ablation'
  | 'about';
