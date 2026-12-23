/** `logo` is a file in public/images/tools. CI/CD has no logo of its own, so it gets a drawn loop. */
export const skills: { name: string; logo?: string; note: string }[] = [
  { name: "Kubernetes", logo: "kubernetes.svg", note: "The lead prop. EKS and AKS in production, operators in Go, and a whole talk on keeping it secure at CNCG Pune." },
  { name: "Docker", logo: "docker.svg", note: "The trunk everything gets packed in before Kubernetes takes it on tour." },
  { name: "AWS", logo: "aws.svg", note: "Certified twice: DevOps Engineer Professional and Solutions Architect Associate. Also on stage at AWS community days in Pune and Vadodara." },
  { name: "Google Cloud", logo: "googlecloud.svg", note: "Associate Cloud Engineer certified. Also on stage at Cloud Community Day Nagpur and Pune." },
  { name: "Azure", logo: "azure.svg", note: "AKS clusters and Azure Monitor. The third cloud, because two were not enough drama." },
  { name: "Terraform", logo: "terraform.svg", note: "I write the infrastructure down once, so nobody has to click it together again." },
  { name: "Argo CD", logo: "argocd.svg", note: "GitOps. If it isn’t in Git, it isn’t in the show." },
  { name: "GitHub Actions", logo: "githubactions.svg", note: "Cue the lights, run the tests, ship it. All on its own." },
  { name: "CI/CD", note: "Goes best with security built in, which is what my AI-driven DevSecOps talk was about." },
  { name: "Git", logo: "git.svg", note: "For undoing whatever I did to the script last night." },
  { name: "Go", logo: "go.svg", note: "For Kubernetes operators and REST APIs. The cutest mascot in tech, too." },
  { name: "Python", logo: "python.svg", note: "For when a task has been done by hand twice, and that’s twice too many." },
  { name: "Linux", logo: "linux.webp", note: "The stage itself. Nothing here stands up without it." },
  { name: "Prometheus", logo: "prometheus.svg", note: "Watches production all night, so I hear about trouble first." },
  { name: "Grafana", logo: "grafana.svg", note: "Detective work, but with nicer charts." },
];
