// Every word and number on this site comes from here.
// Nothing is fetched at runtime and there is no backend.

export const SITE = {
  profile: {
    name: 'Abdelrahman Mohamed Anter',
    title: 'DevOps · Cloud & Infrastructure',
    headline: 'I build cloud infrastructure, and I run it in production.',
    bio: 'Production infrastructure for more than 100 customers: Linux servers, Docker, PostgreSQL and Nginx, backups I have restored, and incidents I fix alone. AWS-certified, a year of formal DevOps training, and four projects in Terraform, Kubernetes and CI/CD.',
    location: 'Egypt · open to relocation',
    available: true,
    availableText: 'Open to DevOps and cloud roles',
    principle: 'Operations first, automation second.',
    photo: 'abdelrahman.jpg',
    email: 'abdoomohamed4567@gmail.com',
    phone: '+20 127 535 6521',
    github: 'https://github.com/abd-elrahman-mohamed-anter',
    linkedin: 'https://www.linkedin.com/in/abd-elrahman-mohamed-anter',
    cv: ''
  },
  theme: { style: 'midnight', accent: '#4CB782', font: 'Inter', lang: 'en' },
  sections: [
    { key: 'bento', label: 'About', nav: 'About', visible: true },
    { key: 'infra', label: 'In production', nav: 'Production', visible: true },
    { key: 'restore', label: 'Restore drill', nav: 'Restore drill', visible: true },
    { key: 'projects', label: 'Selected work', nav: 'Work', visible: true },
    { key: 'terminal', label: 'Terminal', nav: 'Terminal', visible: true },
    { key: 'experience', label: 'Experience & training', nav: 'Experience', visible: true },
    { key: 'contact', label: 'Contact', visible: true }
  ],
  // Only numbers that can be defended in an interview.
  stats: [
    { value: '100+', label: 'Customers running on the systems I administer' },
    { value: '4', label: 'Projects with public repositories' },
    { value: '1', label: 'AWS certification' },
    { value: '1 yr', label: 'Formal DevOps and Linux training' }
  ],
  experience: [
    {
      role: 'Server Administrator',
      company: 'CodeForce',
      from: 'Sep 2026',
      to: 'Present',
      note: 'Sole administrator of production Linux servers running Docker, PostgreSQL and Nginx for 100+ customers. Deploy and migrate customer platforms, including Odoo 17 with module validation, and manage users, roles and access. Take PostgreSQL backups and test the restores. First responder on incidents such as HTTP 502 outages behind the reverse proxy. Write the Bash automation and keep the runbooks current.'
    },
    {
      role: 'DevOps Engineering Program',
      company: 'DEPI — Digital Egypt Pioneers Initiative',
      from: '',
      to: '',
      tag: 'Training',
      note: 'Six-month DevOps track: Linux, Docker, Kubernetes, CI/CD, GitOps, monitoring and infrastructure as code. The final project deployed a full stack to EKS with Terraform, Argo CD, Prometheus and Grafana.'
    },
    {
      role: 'Linux Administration & Cloud Infrastructure',
      company: 'NTI — National Telecommunication Institute',
      from: '',
      to: '',
      tag: 'Training',
      note: 'Two courses on Linux administration and cloud services, alongside Red Hat RH124 and RH134 course work.'
    },
    {
      role: 'B.Sc. Electronics and Communications Engineering',
      company: 'Tanta University',
      from: '2026',
      to: '',
      tag: 'Education',
      note: ''
    }
  ],
  skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'Linux', 'Argo CD', 'GitLab CI/CD', 'GitHub Actions', 'Jenkins', 'Ansible', 'Prometheus', 'Grafana', 'PostgreSQL', 'Nginx', 'Bash', 'Python', 'Git', 'Odoo 17'],
  certs: [
    { name: 'AWS Certified Solutions Architect – Associate', state: 'held' },
    { name: 'Microsoft AZ-104 — studied, exam not taken', state: 'studied' }
  ],
  learning: ['Entra ID', 'OpenShift', 'VMware', 'Microsoft 365', 'Odoo functional configuration'],
  contactTitle: 'Let’s work together.'
};

export const PROJECTS = [
  {
    id: 'p1',
    order: 2,
    flow: ['commit', 'Azure DevOps', 'ACR', 'Argo CD', 'AKS'],
    title: 'GitOps delivery from Azure DevOps to AKS',
    tags: 'Azure DevOps, AKS, ACR, Argo CD, Docker',
    desc: 'A multi-stage Azure DevOps pipeline that builds the voting app, pushes the image to ACR, and rewrites the Kubernetes manifest so Argo CD rolls it out to AKS.',
    problem: 'Image builds and cluster state lived apart: the cluster was updated by hand, so what was running could not be traced back to a commit.',
    approach: 'Build and push stages on a self-hosted Linux agent, tagged with the Build ID. A third stage runs a Bash script that rewrites the image tag in the manifest, commits it back to the repo, and lets Argo CD sync AKS from Git.',
    result: 'One commit now carries the image through ACR into the cluster with no kubectl by hand. Two things bit me: CRLF line endings in the Bash script, and pushing back from a detached HEAD.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/AzureDEVOPS-GitOps'
  },
  {
    id: 'p2',
    order: 1,
    featured: true,
    flow: ['Terraform', 'EKS', 'Argo CD', 'Prometheus'],
    title: 'EKS with Terraform, Argo CD and Prometheus',
    tags: 'Terraform, EKS, Argo CD, Helm, Prometheus, Grafana',
    desc: 'A Spring Boot application on an EKS cluster built from Terraform, deployed by Argo CD and scraped by kube-prometheus-stack.',
    problem: 'I wanted the whole path from AWS account to a monitored application in Git, not a cluster assembled by clicking in the console.',
    approach: 'Terraform for the VPC, subnets, IAM roles and a managed node group. kube-prometheus-stack installed with Helm and a values file, a ServiceMonitor for the application, and an Argo CD application set to automated sync.',
    result: 'terraform apply builds the cluster, Helm installs monitoring and Argo CD keeps the app in sync, so the environment can be rebuilt from the repository. The catch was the ServiceMonitor: it only scraped once it lived in the same namespace as the Prometheus Operator.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/all-argo-spring'
  },
  {
    id: 'p3',
    order: 4,
    flow: ['MySQL', 'PetClinic', 'Prometheus', 'Grafana'],
    title: 'Full stack on Kubernetes with MySQL and dashboards',
    tags: 'Kubernetes, Minikube, MySQL, Prometheus, Grafana, Ingress',
    desc: 'A local cluster running the application against a MySQL StatefulSet, with a metrics exporter, two Grafana dashboards and clean local hostnames.',
    problem: 'A local stack that behaves like production: the app needs a database with real storage, and the database needs to be visible in metrics.',
    approach: 'MySQL as a StatefulSet with a headless service and a volume claim template, credentials in a Secret, and mysqld-exporter behind an init container that waits for MySQL. Prometheus scrapes three targets, Grafana runs JVM and MySQL dashboards, and nginx ingress with hosts entries gives petclinic.local, prometheus.local and grafana.local.',
    result: 'Two things mattered: deploy order, because the app crashloops until MySQL is up, and StatefulSet over Deployment so the volume stays with the pod across restarts.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/k8s-db-prometheus-grafana-local-'
  },
  {
    id: 'p4',
    order: 3,
    flow: ['commit', 'GitLab CI', 'Terraform', 'AWS'],
    title: 'Terraform modules driven by GitLab CI',
    tags: 'Terraform, GitLab CI, S3 backend, DynamoDB, AWS',
    desc: 'A VPC and an EC2 instance built from reusable Terraform modules, driven by a four-stage GitLab pipeline with remote state.',
    problem: 'Infrastructure created by hand is not repeatable, and a shared state file without locking breaks the moment two runs overlap.',
    approach: 'vpc and web modules with outputs wired together, an S3 backend with DynamoDB locking, and pipeline stages for validate, plan, apply and destroy. The plan is saved as an artifact and apply consumes that exact file; apply and destroy sit behind manual gates.',
    result: 'Applying and destroying both run from the pipeline, and the plan that gets applied is the plan that was reviewed, because apply never re-plans.',
    link: 'https://gitlab.com/abdoomohamed4567/cicd-tf'
  }
];
