// All site copy lives here. Edit this file to update the portfolio;
// components only handle layout.

export const PROFILE = {
  name: 'Akhil Golepu',
  firstName: 'Akhil',
  lastName: 'Golepu',
  // Non-breaking hyphen keeps "machine‑learning" on one line.
  headline: 'I build machine‑learning systems that say how sure they are.',
  intro:
    'ML and computer vision engineer, in the final year of a B.Tech in CSE (AI & ML) at Vardhaman College of Engineering, Hyderabad.',
  availability: 'Open to internships and full-time roles.',
  email: 'akhilgolepu9@gmail.com',
  resume: '/resume/AkhilG_resume.pdf',
  links: [
    { label: 'GitHub', href: 'https://github.com/akhilgolepu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akhil-golepu-6648272b9/' },
    { label: 'X (Twitter)', href: 'https://x.com/akhil_golepu' },
  ],
};

// Case studies, strongest first. `results` drive the small charts:
//   kind 'interval'  -> point estimate with a confidence interval on a scale
//   kind 'compare'   -> bars compared on one scale (lower or higher is better)
//   kind 'figure'    -> a single highlighted number
export const CASE_STUDIES = [
  {
    id: 'trn-belief',
    title: 'Terrain-relative navigation',
    summary:
      'Estimates a drone’s position without GPS by matching downward camera images against a satellite map, and publishes that position only when it can back it up.',
    problem:
      'Without GPS, odometry drifts further with every kilometre flown. Matching the ground against a map gives an absolute fix, but some fixes are plainly wrong: repetitive fields, haze, an outdated map.',
    approach:
      'A terrain matcher slides each aerial image over the map across scales and rotations. A calibration model gives every fix a probability of being wrong, a GTSAM factor graph fuses fixes with odometry using robust mixture factors, and a validity state (strong, aging, uncertain, do not publish) tells downstream systems whether to trust the estimate.',
    result:
      'On a held-out 81-minute test flight, run once after the expected results were pre-registered, fused error stayed far below odometry alone at every drift level, and the 95% uncertainty ellipse contained the true position 94–96% of the time.',
    caveat:
      'Built in simulation and on public recorded data (UAV-VisLoc). Odometry is synthetic and no real drone was flown.',
    results: [
      {
        kind: 'compare',
        label: 'Position error at 0.5% drift (RMSE, lower is better)',
        unit: 'm',
        max: 100,
        bars: [
          { name: 'Fused estimate', value: 17.3, highlight: true },
          { name: 'Raw map fixes', value: 36.0 },
          { name: 'Odometry alone', value: 91.5 },
        ],
      },
      {
        kind: 'interval',
        label: 'Share of true positions inside the 95% ellipse',
        min: 0.85,
        max: 1,
        target: 0.95,
        targetLabel: 'target 0.95',
        points: [
          { name: '0.1% drift', value: 0.94 },
          { name: '0.5% drift', value: 0.96 },
          { name: '1% drift', value: 0.95 },
          { name: '2% drift', value: 0.95 },
        ],
      },
    ],
    stack: ['Python', 'GTSAM iSAM2', 'ROS 2', 'OpenCV', 'NumPy'],
    links: [{ label: 'Code and test results', href: 'https://github.com/akhilgolepu/terrain-relative-navigation-belief' }],
  },
  {
    id: 'aquasense',
    title: 'AquaSense groundwater forecasts',
    summary:
      'Forecasts groundwater levels 3, 6 and 12 months ahead at about 5,000 monitoring wells across India, with uncertainty ranges that hold for shallow and deep wells alike.',
    problem:
      'Most Indian aquifers refill once a year, with the monsoon. Farmers and district officers need to know before the dry season how deep the water table will be, how far to trust that number, and whether a warning is worth acting on.',
    approach:
      'Thirteen models on one test: XGBoost with growing sets of weather and climate features, a random forest, a global LSTM, and a zero-shot foundation model. An equal-weight combination was chosen on held-out calibration years, and conformal intervals are pooled by well depth and region and updated as new readings arrive.',
    result:
      'Tested on 2019–2025, years no model saw in training, across more than 30,000 forecasts per horizon. The combined forecast cuts squared error 4.2–4.7% below XGBoost at 3–6 months. A leakage audit found no time leakage in the main evaluation.',
    caveat:
      'The combination is no better than the LSTM alone; the difference is within noise. Warning value is estimated under assumed costs.',
    results: [
      {
        kind: 'compare',
        label: 'Forecast skill over “level stays the same” (higher is better)',
        unit: '',
        max: 1,
        decimals: 3,
        bars: [
          { name: '3 months ahead', value: 0.534 },
          { name: '6 months ahead', value: 0.59, highlight: true },
          { name: '12 months ahead', value: 0.235 },
        ],
      },
      {
        kind: 'figure',
        value: '≤ 3.0 pp',
        label: 'Largest gap between promised and actual interval coverage, for every depth and region class',
      },
    ],
    stack: ['Python', 'XGBoost', 'PyTorch LSTM', 'Chronos-2', 'Conformal prediction', 'React'],
    links: [{ label: 'Code and results', href: 'https://github.com/akhilgolepu/aquasense-groundwater-forecasting' }],
  },
  {
    id: 'churn',
    title: 'Customer churn service',
    summary:
      'A churn-scoring API with calibrated probabilities, a decision threshold set from stated costs, and a model lifecycle that promotes and rolls back versions on its own.',
    problem:
      'A churn score is only useful if the probability means what it says and the cut-off reflects what a retention offer costs. Swapping in a new model should never make things quietly worse.',
    approach:
      'CatBoost served beside a logistic regression challenger. The threshold (0.38) comes from an assumed offer cost, save rate and customer value. New versions go through shadow and canary stages behind a gate that fails closed, with automatic rollback, drift alerts, and Prometheus and Grafana monitoring.',
    result:
      'Test ROC-AUC 0.846 with calibration error of 0.018. On this dataset CatBoost does not beat logistic regression, so the simpler model stays on as a standing challenger. On a second, 10,000-customer dataset the tree model wins by 0.109.',
    caveat: 'Uses the public IBM Telco dataset. Retention-action impact scores are rule-based, not learned.',
    results: [
      {
        kind: 'interval',
        label: 'Test ROC-AUC with 95% confidence interval',
        min: 0.8,
        max: 0.9,
        decimals: 3,
        points: [{ name: 'Served model', value: 0.846, lo: 0.824, hi: 0.868 }],
      },
      { kind: 'figure', value: '0.018', label: 'Expected calibration error on the test split' },
    ],
    stack: ['Python', 'CatBoost', 'SHAP', 'FastAPI', 'PostgreSQL', 'React', 'Prometheus', 'Grafana'],
    links: [
      { label: 'Live app', href: 'https://customer-churn-prediction-alpha-one.vercel.app' },
      { label: 'API docs', href: 'https://customer-churn-prediction-4pvg.onrender.com/docs' },
      { label: 'Code', href: 'https://github.com/akhilgolepu/Customer-Churn-Prediction' },
    ],
  },
  {
    id: 'anpr',
    title: 'Number plate recognition',
    summary:
      'Reads Indian licence plates from images and video and checks them against a vehicle registry, with a review screen for human corrections.',
    problem:
      'Indian plates vary in fonts, layouts and condition, and generic OCR confuses look-alike characters such as 0 and O or 8 and B.',
    approach:
      'YOLOv8s finds the plates. Each crop is contrast-enhanced and denoised before transformer-based OCR reads it. A post-processing layer anchors on state codes and fixes common OCR confusions by position. A FastAPI backend and React dashboard handle the registry and corrections.',
    result: 'The plate detector reaches 99.48% mAP@50, and OCR averages about 95.5% confidence on readings.',
    image: { src: '/project_screenshots/TheAnpr.jpeg', alt: 'The ANPR web dashboard landing page' },
    results: [{ kind: 'figure', value: '99.48%', label: 'Plate detection mAP@50 (YOLOv8s)' }],
    stack: ['YOLOv8', 'TrOCR', 'OpenCV', 'FastAPI', 'React', 'Docker'],
    links: [{ label: 'Code', href: 'https://github.com/akhilgolepu/ANPR' }],
  },
];

export const IN_PROGRESS = {
  title: 'ClauseCheck',
  summary:
    'An assistant for regulated quality documents (FDA 21 CFR Part 11, EU GMP Annex 11, ICH Q9 and Q10) that answers with clause-level citations, abstains when the evidence is weak, and checks SOPs for gaps. Hybrid retrieval with a local Qwen3 model. Results will be published once the frozen test set has been run.',
  href: 'https://github.com/akhilgolepu/ClauseCheck',
};

export const OTHER_PROJECTS = [
  {
    title: 'Customer segmentation',
    detail: 'RFM features with KMeans and GMM, clusters explored in PCA space',
    metric: 'Davies–Bouldin 1.02',
    links: [
      { label: 'Live', href: 'https://customer-segmentation-ten.vercel.app' },
      { label: 'Code', href: 'https://github.com/akhilgolepu/Customer_Segmentation' },
    ],
  },
  {
    title: 'Used car prices',
    detail: 'Random forest on CarDekho listings, with feature importance in a Streamlit app',
    metric: 'R² 0.87',
    links: [{ label: 'Code', href: 'https://github.com/akhilgolepu/Car-Price-Prediction' }],
  },
  {
    title: 'California house prices',
    detail: 'Regression models served as a full-stack web app',
    links: [{ label: 'Code', href: 'https://github.com/akhilgolepu/California-House-Price-Prediction' }],
  },
  {
    title: 'Traffic sign classifier',
    detail: 'CNN image classification of road signs',
    links: [{ label: 'Code', href: 'https://github.com/akhilgolepu/TrafficSignPredictor' }],
  },
  {
    title: 'Fuzzy set operations',
    detail: 't-norms and s-norms with numerical checks of De Morgan’s laws',
    links: [{ label: 'Code', href: 'https://github.com/akhilgolepu/Fuzzy-Set-Operations-and-De-Morgans-Law-Verifier' }],
  },
];

export const ABOUT = {
  paragraphs: [
    'I like problems where a confident wrong answer is worse than no answer: a drone that trusts a bad position fix, a groundwater warning nobody should act on, a model update that quietly makes predictions worse. Most of my work is about measuring that honestly, with held-out tests, calibration checks and written-down caveats.',
    'I’m most drawn to computer vision on aerial and satellite imagery, and to the MLOps work that keeps models reproducible once they ship: versioned data with DVC, experiment tracking with MLflow, and deployment pipelines.',
  ],
  facts: [
    { term: 'Based in', detail: 'Hyderabad, India' },
    { term: 'Studying', detail: 'B.Tech CSE (AI & ML), Vardhaman College of Engineering, CGPA 8.18, graduating June 2027' },
    { term: 'Experience', detail: 'Python Programmer Intern, MotionCut (remote), Sep–Oct 2024' },
    { term: 'Languages', detail: 'English, Telugu, Hindi' },
  ],
};

export const TOOLKIT = [
  { group: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'XGBoost', 'CatBoost', 'Transfer learning'] },
  { group: 'Computer vision', items: ['YOLO', 'OpenCV', 'TrOCR', 'Segmentation', 'Augmentation', 'Image registration'] },
  { group: 'Uncertainty', items: ['Calibration', 'Conformal prediction', 'Bootstrap intervals', 'Factor graphs (GTSAM)'] },
  { group: 'MLOps and backend', items: ['DVC', 'MLflow', 'Docker', 'FastAPI', 'PostgreSQL', 'Prometheus', 'Grafana', 'ROS 2'] },
  { group: 'Data', items: ['pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL'] },
  { group: 'Languages', items: ['Python', 'SQL', 'Java', 'JavaScript'] },
];

export const EDUCATION = [
  {
    school: 'Vardhaman College of Engineering',
    detail: 'B.Tech, Computer Science and Engineering (AI & ML)',
    score: 'CGPA 8.18',
    years: '2023–2027',
  },
  { school: 'Ratna Junior College', detail: 'Intermediate (MPC)', score: '85.9%', years: '2023' },
  { school: 'Heritage Valley The Indian School', detail: 'Class X (ICSE)', score: '81.6%', years: '2021' },
];
