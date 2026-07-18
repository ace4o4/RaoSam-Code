// Server component — fetches GitHub GraphQL data at request time
// Falls back to mock data if GITHUB_TOKEN is not set

export interface Repo {
  name: string
  description: string | null
  url: string
  stargazerCount: number
  primaryLanguage: { name: string; color: string } | null
  homepageUrl: string | null
}

const MOCK_PROJECTS: Repo[] = [
  {
    name: 'luxelaps',
    description: 'Social platform for car enthusiasts — discover, share, and connect over your passion for cars.',
    url: 'https://github.com/RaoSam-Code/luxelaps',
    stargazerCount: 12,
    primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
    homepageUrl: 'https://luxelaps.xyz',
  },
  {
    name: 'ai-resume-parser',
    description: 'GPT-powered resume analysis and job matching tool. Upload a PDF, get structured insights in seconds.',
    url: 'https://github.com/RaoSam-Code/ai-resume-parser',
    stargazerCount: 28,
    primaryLanguage: { name: 'Python', color: '#3572A5' },
    homepageUrl: null,
  },
  {
    name: '3d-portfolio-engine',
    description: 'WebGL-powered interactive portfolio framework built with Three.js and custom GLSL shaders.',
    url: 'https://github.com/RaoSam-Code/3d-portfolio-engine',
    stargazerCount: 45,
    primaryLanguage: { name: 'JavaScript', color: '#f1e05a' },
    homepageUrl: null,
  },
  {
    name: 'graphql-dashboard',
    description: 'Real-time analytics dashboard with subscriptions, built on React + GraphQL + PostgreSQL.',
    url: 'https://github.com/RaoSam-Code/graphql-dashboard',
    stargazerCount: 19,
    primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
    homepageUrl: null,
  },
  {
    name: 'devflow',
    description: 'A developer productivity tool — track your coding sessions, PRs, and team velocity in one place.',
    url: 'https://github.com/RaoSam-Code/devflow',
    stargazerCount: 7,
    primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
    homepageUrl: null,
  },
  {
    name: 'open-components',
    description: 'Unstyled, accessible React component library. Zero dependencies, full customisation.',
    url: 'https://github.com/RaoSam-Code/open-components',
    stargazerCount: 33,
    primaryLanguage: { name: 'TypeScript', color: '#3178c6' },
    homepageUrl: null,
  },
]

const GITHUB_GRAPHQL = 'https://api.github.com/graphql'

const PINNED_QUERY = `{
  viewer {
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name
          description
          url
          stargazerCount
          homepageUrl
          primaryLanguage {
            name
            color
          }
        }
      }
    }
  }
}`

export async function fetchGithubProjects(): Promise<Repo[]> {
  const token = process.env.GITHUB_TOKEN
  if (!token) return MOCK_PROJECTS

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: 'POST',
      headers: {
        Authorization: `bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: PINNED_QUERY }),
      next: { revalidate: 3600 },
    })
    if (!res.ok) return MOCK_PROJECTS
    const json = await res.json()
    const nodes: Repo[] = json?.data?.viewer?.pinnedItems?.nodes ?? []
    return nodes.length > 0 ? nodes : MOCK_PROJECTS
  } catch {
    return MOCK_PROJECTS
  }
}
