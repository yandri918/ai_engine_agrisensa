export interface ServiceHealth {
  name: string;
  url: string;
  status: "online" | "offline" | "degraded";
  latencyMs?: number;
}

export interface CropPredictionInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  target_crops?: string[];
}

export interface ShapFactor {
  feature?: string;
  factor?: string;
  impact: number;
  status?: string;
  interpretation?: string;
}

export interface CropPredictionResult {
  recommended_crop: string;
  variety?: string;
  confidence: number;
  yield_potential: string;
  fertilizer_recommendation: string;
  all_crops_ranked?: Array<{
    crop: string;
    category: string;
    variety: string;
    score: number;
    yield_potential: string;
    fertilizer: string;
    factor_scores?: Record<string, number>;
  }>;
  alternative_crops: Array<{
    crop: string;
    category: string;
    score: number;
    yield_potential: string;
  }>;
  shap_factors: ShapFactor[];
  soil_status: {
    npk_balance: string;
    ph_category: string;
    actionable_advice: string;
  };
}

export interface MonteCarloInput {
  crop_type: string;
  land_area_ha: number;
  initial_capital: number;
  seed_cost_per_ha: number;
  fertilizer_cost_per_ha: number;
  labor_cost_per_ha: number;
  expected_yield_ton_per_ha: number;
  min_market_price_per_kg: number;
  max_market_price_per_kg: number;
}

export interface MonteCarloResult {
  expected_profit: number;
  min_profit: number;
  max_profit: number;
  roi_percentage: number;
  probability_of_profit: number;
  value_at_risk_95: number;
  risk_level: "Rendah" | "Moderat" | "Tinggi";
  distribution_bins: Array<{
    range: string;
    count: number;
    probability: number;
  }>;
  recommendations: string[];
}

export interface DataAnalystInput {
  komoditas: string;
  lokasi?: string;
  luas_ha?: number;
  predicted_yield?: number;
  soil_data?: {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    ph: number;
    moisture: number;
  };
  market_data?: {
    current_price: number;
    target_price: number;
    historical_prices: number[];
  };
  weather_data?: {
    rainfall_mm: number;
    temperature_c: number;
  };
  financial_data?: {
    total_biaya_rp: number;
  };
  urea_kg?: number;
  npk_kg?: number;
  organik_kg?: number;
  chart_format?: string;
}

export interface ExecutiveInsightResult {
  komoditas: string;
  lokasi: string;
  executive_summary: string;
  overall_health_score: number;
  market_health_score: number;
  agronomic_health_score: number;
  financial_resilience_score: number;
  climate_risk_score: number;
  esg_carbon_score: number;
  key_findings: string[];
  risk_assessment: {
    level: "RENDAH" | "MODERAT" | "TINGGI";
    volatilitas_harga_pct: number;
    probabilitas_rugi_pct: number;
    var_95_rp: number;
    faktor_risiko_utama: string;
  };
  strategic_action_plan: Array<{
    priority: "TINGGI" | "SEDANG" | "RENDAH";
    kategori: string;
    rekomendasi: string;
    estimasi_dampak: string;
  }>;
  financial_metrics: {
    total_biaya_rp: number;
    total_pendapatan_rp: number;
    laba_bersih_rp: number;
    roi_persen: number;
    bep_rp: number;
    bep_ton: number;
    margin_of_safety_persen: number;
  };
  market_dynamics: {
    harga_saat_ini_rp: number;
    target_harga_rp: number;
    volatilitas_persen: number;
    momentum_persen: number;
    tren: "BULLISH" | "BEARISH";
  };
  climate_diagnostics: {
    curah_hujan_mm: number;
    suhu_c: number;
    status_iklim: string;
  };
  carbon_diagnostics: {
    total_emisi_kg_co2e: number;
    intensitas_emisi_kg_per_ton: number;
    kategori_esg: string;
  };
  visualizations: {
    chart_format: string;
  };
  timestamp: string;
}
