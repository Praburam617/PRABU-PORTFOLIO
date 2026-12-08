export interface ProjectScreenshot {
  id: string;
  src: string;
  title: string;
  description: string;
  group: string;
  device?: 'desktop' | 'mobile';
  featured?: boolean;
}

export interface ProjectFeatureGroup {
  category: string;
  badge?: string;
  items: string[];
}

export interface ProjectData {
  slug: 'alertvision' | 'civicshield-ai';
  route: string;
  shortTitle: string;
  heroSubtitle: string;
  fullTitle: string;
  category: string;
  shortDescription: string;
  overview: string;
  thumbnail: string;
  thumbnailAlt: string;
  techStack: string[];
  liveDemoUrl: string;
  githubUrl: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSteps: { step: string; detail: string }[];
  featureGroups: ProjectFeatureGroup[];
  securityFeatures: string[];
  technicalNotes: string[];
  limitations: string[];
  disclaimer?: string;
  screenshots: ProjectScreenshot[];
  nextProject: {
    slug: string;
    title: string;
    route: string;
  };
}

export const ALERTVISION_PROJECT: ProjectData = {
  slug: 'alertvision',
  route: '/projects/alertvision',
  shortTitle: 'AlertVision',
  heroSubtitle: 'AI Video Surveillance',
  fullTitle: 'AlertVision — AI-Powered Smart Surveillance System',
  category: 'Computer Vision · Artificial Intelligence · Security',
  shortDescription:
    'An AI-powered video surveillance platform designed to monitor live camera feeds, analyse recorded video, identify potential safety incidents, and support security personnel through automated alerts, evidence capture, and incident management.',
  overview:
    'AlertVision is a full-stack computer vision surveillance platform built to assist security personnel by analyzing live camera feeds and recorded video footage. Combining YOLOv8 object and pose detection with OpenCV frame processing and a Flask web dashboard, it flags potential safety events, captures keyframe and video clip evidence with SHA-256 integrity hashes, and routes incidents through a structured human-verification workflow.',
  thumbnail: '/assets/alertvision/dashboard_desktop.webp',
  thumbnailAlt: 'AlertVision desktop surveillance dashboard showing camera previews and incident alerts',
  techStack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Flask', 'SQLite', 'JavaScript'],
  liveDemoUrl: 'https://alertvision-demo.vercel.app/',
  githubUrl: 'https://github.com/Praburam617/ALERTVISION',
  problemStatement:
    'Traditional video surveillance often depends on continuous manual monitoring, making it difficult for security personnel to identify and review potential incidents efficiently across multiple camera feeds and hours of recorded footage.',
  proposedSolution:
    'AlertVision combines computer vision, AI-assisted video analysis, activity detection, evidence capture, and incident management within a unified surveillance interface—helping operators triage flagged events faster while preserving human verification at every critical decision point.',
  architectureSteps: [
    { step: 'Camera / Recorded Video', detail: 'Live optical camera stream or uploaded MP4/WebM/AVI footage' },
    { step: 'OpenCV Frame Processing', detail: 'Frame extraction, resizing, and region-of-interest preparation' },
    { step: 'YOLOv8 Object & Pose Detection', detail: 'Inference for person/vehicle bounding boxes and human keypoints' },
    { step: 'Tracking & Activity Analysis', detail: 'Temporal tracking, spatial overlap, and heuristic posture checks' },
    { step: 'Potential Incident Detection', detail: 'Flags candidate events with severity level and confidence score' },
    { step: 'Evidence Capture & Alerts', detail: 'Saves keyframe snapshots, 10-second clips, and SHA-256 hashes' },
    { step: 'Flask Surveillance Dashboard', detail: 'Role-based review center, analytics, and audit trail interface' },
  ],
  featureGroups: [
    {
      category: 'Trained AI & Computer Vision Models',
      badge: 'Model-Driven',
      items: [
        'YOLOv8 object detection for people, vehicles, and scene entities',
        'Human pose estimation for posture and body keypoint tracking',
        'Live camera monitoring with configurable camera hardware profiles',
        'Recorded video analysis supporting footage upload and clip extraction',
      ],
    },
    {
      category: 'Heuristic Activity Indicators (Human Verification Required)',
      badge: 'Heuristic + Review',
      items: [
        'Potential fall and collapse detection based on posture & aspect-ratio heuristics',
        'Potential physical altercation detection via spatial overlap & motion heuristics',
        'Restricted zone intrusion alerts using virtual perimeter centroid checks',
        'Unattended object monitoring for stationary items',
        'Vehicle proximity and collision indicators',
        'Fire and smoke indicators',
      ],
    },
    {
      category: 'Operations, Evidence & Platform Capabilities',
      badge: 'Workflow & Security',
      items: [
        'Automated incident alerts and notification delivery preferences',
        'Evidence screenshot and 10-second video clip capture',
        'Incident review and verification modal with analyst notes',
        'Configurable industry surveillance profiles (e.g., Bank Mode, sensitivity controls)',
        'Reports and analytics with trend charts, CSV export, and PDF reporting',
        'Role-based access control across Desktop and Mobile responsive layouts',
      ],
    },
  ],
  securityFeatures: [
    'Argon2id password hashing for credential protection',
    'SHA-256 evidence integrity verification for captured artifacts',
    'Role-Based Access Control (Administrator, Security Officer, Viewer)',
    'Structured incident review and human verification workflow',
    'Comprehensive audit trails logging authentication and operator actions',
    'Secure local SQLite data management without external cloud exposure',
  ],
  technicalNotes: [
    'AlertVision explicitly separates trained YOLOv8 object/pose inference from rule-based heuristic indicators in the Incident Center, ensuring operators see both the detection type and confidence score before confirming an incident.',
    'All flagged events default to "Pending Review" so human security personnel retain full authority over incident verification and escalation.',
  ],
  limitations: [
    'Heuristic indicators (such as spatial overlap for altercations or horizontal posture for falls) can produce false positives under occlusion, low lighting, or crowded scenes and require human verification.',
    'Live camera monitoring depends on connected local camera hardware; when no physical camera is attached, the Live Monitoring view operates in an offline demonstration state.',
    'CPU-based inference prioritizes accessibility on standard hardware, which constrains maximum simultaneous high-resolution stream throughput compared to dedicated GPU servers.',
    'Future improvements include multi-camera cross-tracking, fine-tuned domain-specific datasets, and hardware-accelerated TensorRT inference.',
  ],
  screenshots: [
    {
      id: 'av-dashboard-desktop',
      src: '/assets/alertvision/dashboard_desktop.webp',
      title: 'Surveillance Dashboard',
      description: 'Displays surveillance previews, recorded incidents, alerts, and monitoring status.',
      group: 'Core Surveillance Workspace',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'av-video-analysis',
      src: '/assets/alertvision/video_analysis.webp',
      title: 'Recorded Video Analysis',
      description: 'Shows footage upload, configurable detection features, and previously analysed evidence.',
      group: 'Core Surveillance Workspace',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'av-incidents-center',
      src: '/assets/alertvision/incidents_center.webp',
      title: 'Incident Management',
      description: 'Displays flagged incidents, severity classification, confidence indicators, filtering, and review controls.',
      group: 'Incident Triage & Evidence Review',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'av-incident-review',
      src: '/assets/alertvision/incident_review_modal.webp',
      title: 'Incident Evidence Review',
      description: 'Demonstrates keyframe evidence, recorded video clips, review status, and verification notes.',
      group: 'Incident Triage & Evidence Review',
      device: 'desktop',
    },
    {
      id: 'av-alerts',
      src: '/assets/alertvision/alerts_notifications.webp',
      title: 'Alerts & Notifications',
      description: 'Shows recent security alerts, notification channels, severity preferences, and delivery history.',
      group: 'Incident Triage & Evidence Review',
      device: 'desktop',
    },
    {
      id: 'av-live-monitoring',
      src: '/assets/alertvision/live_monitoring.png',
      title: 'Live Camera Monitoring',
      description: 'Demonstrates the camera monitoring interface, configurable camera hardware, and detection alerts. The supplied screenshot shows the offline state.',
      group: 'Core Surveillance Workspace',
      device: 'desktop',
    },
    {
      id: 'av-reports',
      src: '/assets/alertvision/reports_analytics.webp',
      title: 'Reports & Analytics',
      description: 'Displays incident trends, category distributions, review status, and report export functionality.',
      group: 'Administration, Profiles & Analytics',
      device: 'desktop',
    },
    {
      id: 'av-settings',
      src: '/assets/alertvision/settings_profiles.webp',
      title: 'Surveillance Profiles',
      description: 'Shows industry-specific monitoring configurations, detection sensitivity, and capability classifications.',
      group: 'Administration, Profiles & Analytics',
      device: 'desktop',
    },
    {
      id: 'av-user-management',
      src: '/assets/alertvision/user_management.png',
      title: 'Role-Based User Management',
      description: 'Demonstrates administrator, security officer, and viewer roles along with audit trails.',
      group: 'Administration, Profiles & Analytics',
      device: 'desktop',
    },
    {
      id: 'av-landing',
      src: '/assets/alertvision/landing_page.webp',
      title: 'Public Overview',
      description: 'Introduces the surveillance platform, monitoring environments, and available capabilities.',
      group: 'Onboarding & Mobile Accessibility',
      device: 'desktop',
    },
    {
      id: 'av-login',
      src: '/assets/alertvision/login_page.webp',
      title: 'Secure Authentication',
      description: 'Shows the secure sign-in interface and authentication architecture.',
      group: 'Onboarding & Mobile Accessibility',
      device: 'desktop',
    },
    {
      id: 'av-mobile',
      src: '/assets/alertvision/dashboard_mobile.webp',
      title: 'Mobile Responsiveness',
      description: 'Demonstrates the dashboard layout optimized for smaller screens.',
      group: 'Onboarding & Mobile Accessibility',
      device: 'mobile',
      featured: true,
    },
  ],
  nextProject: {
    slug: 'civicshield-ai',
    title: 'CivicShield AI — Intelligent Crime Reporting System',
    route: '/projects/civicshield-ai',
  },
};

export const CIVICSHIELD_PROJECT: ProjectData = {
  slug: 'civicshield-ai',
  route: '/projects/civicshield-ai',
  shortTitle: 'CivicShield AI',
  heroSubtitle: 'Intelligent Crime Reporting',
  fullTitle: 'CivicShield AI — Intelligent Crime Reporting System',
  category: 'Natural Language Processing · Machine Learning · Full-Stack Development',
  shortDescription:
    'An AI-assisted complaint reporting and management platform that provides intelligent crime category suggestions, bilingual citizen guidance, evidence submission, officer assignment, and transparent complaint tracking.',
  overview:
    'CivicShield AI is an educational and portfolio demonstration platform designed to modernize citizen grievance and incident reporting workflows. Built with Python, Flask, Scikit-learn, and NLP, it assists citizens with automatic crime category suggestions during a guided four-step submission process, offers bilingual English and Tamil guidance through JAO AI, and provides role-based dashboards for citizens, administrators, and investigating officers.',
  thumbnail: '/assets/civicshield/fig1_landing_page.png',
  thumbnailAlt: 'CivicShield AI citizen portal landing page with JAO AI assistant and quick docket tracker',
  techStack: ['Python', 'Flask', 'Scikit-learn', 'NLP', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
  liveDemoUrl: 'https://praburam.pythonanywhere.com/',
  githubUrl: 'https://github.com/Praburam617/CivicShield-AI',
  problemStatement:
    'Conventional complaint reporting workflows often involve manual paper processes, unclear crime categorization for citizens, and limited visibility into case progress after submission.',
  proposedSolution:
    'CivicShield AI demonstrates an intelligent digital complaint reporting workflow featuring NLP-based category suggestions, a guided four-step intake form, bilingual citizen assistance, role-based officer assignment, and milestone-based status tracking.',
  disclaimer:
    'Educational & Portfolio Demonstration Notice: CivicShield AI is an independent educational and portfolio demonstration project, not an official government or law enforcement platform. All complaint statistics, reference numbers, and officer profiles shown in the interface are demonstration data.',
  architectureSteps: [
    { step: 'Citizen Complaint Submission', detail: 'Guided 4-step intake wizard with incident narrative' },
    { step: 'NLP & ML Category Suggestion', detail: 'Scikit-learn text classification suggests relevant crime category' },
    { step: 'Location & Police Station Selection', detail: 'District & jurisdiction routing with demonstration officer directory' },
    { step: 'Evidence Submission', detail: 'Supporting documents, media upload, and unique reference ID' },
    { step: 'Administrator Review', detail: 'Intake verification, priority triage, and audit logging' },
    { step: 'Officer Assignment', detail: 'Case routed to station officer within the demonstration workflow' },
    { step: 'Investigation Status Updates', detail: 'Milestone updates recorded by assigned officer' },
    { step: 'Citizen Complaint Tracking', detail: 'Real-time timeline visibility and PDF/CSV docket summary' },
  ],
  featureGroups: [
    {
      category: 'Citizen Intake & Bilingual Guidance',
      badge: 'Citizen Portal',
      items: [
        'Citizen registration and secure authentication',
        'Four-step guided complaint submission workflow',
        'AI-assisted crime category suggestions via Scikit-learn NLP',
        'District and police station selection with station-wise officer directory',
        'Supporting evidence upload and unique complaint reference numbers',
        'English and Tamil citizen assistance with JAO AI virtual guide',
      ],
    },
    {
      category: 'Role-Based Management & Analytics',
      badge: 'Admin & Officer',
      items: [
        'Administrator command center for complaint review and user management',
        'Officer directory management and login provisioning',
        'Police officer dashboard for assigned cases and evidence review',
        'Investigation status updates and milestone tracking timeline',
        'Crime complaint analytics with search, filtering, and CSV/PDF exports',
        'Responsive mobile citizen interface',
      ],
    },
  ],
  securityFeatures: [
    'Role-Based Access Control separating Citizen, Administrator, and Police Officer views',
    'Protected password and account security management',
    'Unique complaint reference numbers for controlled status lookup',
    'Protected evidence file handling and submission validation',
    'Administrative audit logs tracking system and case actions',
  ],
  technicalNotes: [
    'JAO AI (Justice Assistance Officer) is a bilingual virtual guidance assistant built into the portal to help citizens navigate complaint submission steps, supporting evidence formats, category selection, and status tracking in English and Tamil.',
    'JAO AI provides structured workflow guidance and does not provide official police services, legal advice, or emergency dispatch.',
    'Crime category suggestions are generated using a Scikit-learn NLP text classification pipeline trained on representative incident descriptions, allowing the citizen to review and apply or override the suggestion.',
  ],
  limitations: [
    'CivicShield AI is a portfolio demonstration system; officer directories, station rosters, and complaint analytics represent simulated demonstration records.',
    'JAO AI operates as a guided workflow assistant rather than an autonomous legal advisor or emergency response system.',
    'Future enhancements could include real-time notification webhooks, verifiable digital signatures on exported PDF dockets, and expanded multi-lingual NLP classification.',
  ],
  screenshots: [
    {
      id: 'cs-landing',
      src: '/assets/civicshield/fig1_landing_page.png',
      title: 'Citizen Portal',
      description: 'Introduces the complaint reporting platform, JAO AI assistant, and quick complaint tracker.',
      group: 'Citizen Portal & Onboarding',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'cs-landing-sections',
      src: '/assets/civicshield/fig1b_landing_sections.png',
      title: 'Platform Workflow',
      description: 'Explains registration, complaint submission, case review, tracking, and platform capabilities.',
      group: 'Citizen Portal & Onboarding',
      device: 'desktop',
    },
    {
      id: 'cs-citizen-dashboard',
      src: '/assets/civicshield/fig2_citizen_dashboard(1).webp',
      title: 'Citizen Dashboard',
      description: 'Shows complaint summaries, recent complaints, case status, and access to JAO AI.',
      group: 'Citizen Portal & Onboarding',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'cs-smart-submission',
      src: '/assets/civicshield/fig3_smart_complaint_submission.webp',
      title: 'AI-Assisted Complaint Submission',
      description: 'Demonstrates NLP-based crime category suggestions from incident descriptions.',
      group: 'AI Intake, Routing & Tracking',
      device: 'desktop',
      featured: true,
    },
    {
      id: 'cs-station-directory',
      src: '/assets/civicshield/fig4_station_officer_directory.webp',
      title: 'Police Station & Officer Directory',
      description: 'Shows district and station selection alongside the demonstration officer directory.',
      group: 'AI Intake, Routing & Tracking',
      device: 'desktop',
    },
    {
      id: 'cs-tracking-timeline',
      src: '/assets/civicshield/fig5_complaint_tracking_timeline.png',
      title: 'Complaint Tracking Timeline',
      description: 'Shows the progression from submission and station review to investigation and resolution.',
      group: 'AI Intake, Routing & Tracking',
      device: 'desktop',
    },
    {
      id: 'cs-admin-dashboard',
      src: '/assets/civicshield/fig6_admin_dashboard.webp',
      title: 'Administrator Command Center',
      description: 'Displays complaint statistics, management controls, and reporting features.',
      group: 'Administration, Officers & Analytics',
      device: 'desktop',
    },
    {
      id: 'cs-manage-officers',
      src: '/assets/civicshield/fig7_manage_officers.webp',
      title: 'Officer Directory Management',
      description: 'Demonstrates officer profile management, station filtering, and login provisioning.',
      group: 'Administration, Officers & Analytics',
      device: 'desktop',
    },
    {
      id: 'cs-officer-dashboard',
      src: '/assets/civicshield/fig8_officer_dashboard.png',
      title: 'Police Officer Dashboard',
      description: 'Shows assigned complaints, investigation status, and case management.',
      group: 'Administration, Officers & Analytics',
      device: 'desktop',
    },
    {
      id: 'cs-crime-analytics',
      src: '/assets/civicshield/fig9_crime_analytics.png',
      title: 'Complaint Analytics',
      description: 'Shows complaint distribution, resolution trends, category analysis, and report exports.',
      group: 'Administration, Officers & Analytics',
      device: 'desktop',
    },
    {
      id: 'cs-jao-ai',
      src: '/assets/civicshield/fig10_jao_ai_assistant(1).webp',
      title: 'JAO AI Virtual Assistant',
      description: 'Demonstrates bilingual complaint guidance and the citizen assistance interface.',
      group: 'Bilingual Assistant, Security & Mobile',
      device: 'desktop',
    },
    {
      id: 'cs-profile-security',
      src: '/assets/civicshield/fig11_profile_account_security.png',
      title: 'Profile & Account Security',
      description: 'Shows profile management and password security controls (demonstration phone redacted).',
      group: 'Bilingual Assistant, Security & Mobile',
      device: 'desktop',
    },
    {
      id: 'cs-mobile',
      src: '/assets/civicshield/fig12_mobile_responsive(1).webp',
      title: 'Mobile Citizen Portal',
      description: 'Demonstrates the responsive mobile landing page and JAO AI integration.',
      group: 'Bilingual Assistant, Security & Mobile',
      device: 'mobile',
      featured: true,
    },
  ],
  nextProject: {
    slug: 'alertvision',
    title: 'AlertVision — AI-Powered Smart Surveillance System',
    route: '/projects/alertvision',
  },
};

export const PROJECTS_LIST = [ALERTVISION_PROJECT, CIVICSHIELD_PROJECT];
