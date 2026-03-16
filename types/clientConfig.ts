export type FeatureConfig = {
    enabled:boolean;
}

export type Features = {
    trading:FeatureConfig
    portfolio:FeatureConfig
    analytics:FeatureConfig
    advancedCharts:FeatureConfig
    algoTrading:FeatureConfig
}

export type ClientTheme={
    primary:string
    secondary:string
    font?:string
}

export type ClientAssets = {
    logo:string;
    favicon:string;
}

export type ClientTypography = {
    fontFamily:string;
}

export type ClientConfig = {
    id:string;
    logo:string;
    name:string;
    apiBaseUrl:string;
    theme:ClientTheme;
    assets:ClientAssets;
    // typography:ClientTypography
    features:Features
}
