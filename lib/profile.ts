export interface Role {
  title: string
  org: string
  dates: string
  points: string[]
}

export const roles: Role[] = [
  {
    title: 'Software developer',
    org: 'Women’s Refugee Care',
    dates: 'Sep to Dec 2025',
    points: [
      'Built a check-in system covering intake for more than 400 refugee households in Providence.',
      'Cut manual data entry by about 60% with automated visit tracking and error checks.',
    ],
  },
  {
    title: 'ML engineer',
    org: 'Metabilia, through BrownSPARK',
    dates: 'Jun to Aug 2025',
    points: [
      'Built the computer vision pipeline and APIs behind an autograph authentication platform.',
      'Brought signature processing down from 12 seconds to under 3.',
    ],
  },
  {
    title: 'Operations and facility supervisor',
    org: 'Brown University Athletics',
    dates: 'Jul 2024 to present',
    points: [
      'Supervise 8 to 12 fitness assistants in a facility with more than 1,000 weekly users.',
    ],
  },
]

export const skills: { label: string; items: string }[] = [
  { label: 'Languages', items: 'Python, TypeScript, JavaScript, SQL, Java, Bash' },
  { label: 'Machine learning', items: 'PyTorch, scikit-learn, XGBoost, YOLOv8, OpenCV' },
  { label: 'Data and statistics', items: 'Pandas, NumPy, Statsmodels, econometrics, Streamlit' },
  { label: 'Backend', items: 'FastAPI, PostgreSQL, MongoDB, Redis, REST APIs' },
  { label: 'Web and delivery', items: 'React, Next.js, Docker, GitHub Actions, Linux' },
  { label: 'Networking', items: 'Cisco Packet Tracer, VLANs, OSPF, subnetting' },
]
