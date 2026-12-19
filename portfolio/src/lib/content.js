// Every word and number on this site comes from here.
// Nothing is fetched at runtime and there is no backend.

export const SITE = {
  profile: {
    name: 'Abdelrahman Mohamed Anter',
    title: 'DevOps · Cloud & Infrastructure',
    headline: 'I build cloud infrastructure, and I run it in production.',
    bio: 'I own production Linux servers for more than 100 customers: Docker, PostgreSQL, Nginx and Odoo, backups I have restored, and incidents I handle end to end. AWS-certified, trained at two institutions, and five detailed projects in Terraform, Kubernetes and CI/CD.',
    location: 'Egypt · open to relocation',
    available: true,
    availableText: 'Open to DevOps and cloud roles',
    now: 'DevOps / Server Administrator at CodeForce · Sep 2026 – Present',
    principle: 'Operations first, automation second.',
    photo: 'abdelrahman.jpg',
    email: 'abdoomohamed4567@gmail.com',
    phone: '',
    github: 'https://github.com/abd-elrahman-mohamed-anter',
    linkedin: 'https://www.linkedin.com/in/abd-elrahman-mohamed-anter',
    // Leave cvDocx empty until a Word file is added to public/; the button only offers formats that exist.
    cv: 'Abdelrahman-Mohamed_CV.pdf',
    cvDocx: ''
  },
  theme: { style: 'midnight', accent: '#4CB782', font: 'Inter', lang: 'en' },
  sections: [
    { key: 'bento', label: 'About me', nav: 'About', visible: true },
    { key: 'experience', label: 'Experience & training', nav: 'Experience', visible: true },
    { key: 'projects', label: 'Projects', nav: 'Projects', visible: true },
    { key: 'infra', label: 'What I run in production', nav: 'Production', visible: true },
    { key: 'restore', label: 'Restore drill', nav: 'Restore drill', visible: true },
    { key: 'terminal', label: 'Terminal', nav: 'Terminal', visible: true },
    { key: 'contact', label: 'Contact', visible: true }
  ],
  // Only numbers that can be defended in an interview.
  stats: [
    { value: '100+', label: 'Customers on the production platforms I support' },
    { value: '1', label: 'AWS certification' },
    { value: '2', label: 'Training institutions: DEPI and NTI' }
  ],
  experience: [
    {
      role: 'DevOps / Server Administrator',
      company: 'CodeForce',
      from: 'Sep 2026',
      to: 'Present',
      tag: 'Work',
      note: 'Sole administrator of the production Linux servers behind 100+ customers, running Docker, PostgreSQL, Nginx and Odoo 17. Deploy and migrate customer platforms with module validation, and manage users, roles and access. Take PostgreSQL backups and test the restores. First responder on incidents such as HTTP 502 outages behind the reverse proxy. Migrated host-level Nginx sites to Nginx Proxy Manager in Docker. Write the Bash automation and keep the runbooks current.'
    },
    {
      role: 'DevOps Engineering Program',
      company: 'DEPI — Digital Egypt Pioneers Initiative',
      from: 'Jun 2025',
      to: 'Dec 2025',
      tag: 'Training',
      note: 'Six-month DevOps track: Linux, Docker, Kubernetes, CI/CD, GitOps, monitoring and infrastructure as code. The final project deployed a full stack to EKS with Terraform, Argo CD, Prometheus and Grafana.'
    },
    {
      role: 'Cloud Infrastructure',
      company: 'NTI — Alexandria',
      from: 'Jan 2026',
      to: 'Feb 2026',
      tag: 'Training',
      note: 'Highly available AWS architectures following the Well-Architected Framework: EC2, VPC with public and private subnets, NAT Gateway, ALB/NLB, Auto Scaling, Route 53, S3 and CloudWatch.'
    },
    {
      role: 'Linux Administration',
      company: 'NTI — Remote',
      from: 'Jun 2025',
      to: 'Jul 2025',
      tag: 'Training',
      note: 'RHEL and Ubuntu in hands-on labs: users, groups, permissions, storage, networking and services, with Bash automation and troubleshooting.'
    },
    {
      role: 'B.Sc. Electronics and Communications Engineering',
      company: 'Tanta University',
      from: '2021',
      to: '2026',
      tag: 'Education',
      note: ''
    }
  ],
  skills: ['AWS', 'Azure', 'Kubernetes', 'Helm', 'Terraform', 'Docker', 'Linux', 'Argo CD', 'GitLab CI/CD', 'GitHub Actions', 'Azure DevOps', 'Jenkins', 'Ansible', 'Prometheus', 'Grafana', 'PostgreSQL', 'Nginx', 'Nginx Proxy Manager', 'Bash', 'Python', 'Git', 'Odoo 17'],
  certs: [
    { name: 'AWS Certified Solutions Architect \u2013 Associate', state: 'held' },
    { name: 'Microsoft AZ-104 (Azure Administrator) \u2013 studied, exam not taken', state: 'studied' }
  ],
  learning: ['Entra ID', 'OpenShift', 'VMware', 'Microsoft 365', 'Odoo functional configuration'],
  contactTitle: 'Let’s work together.'
};

export const PROJECTS = [
  {
    id: 'p0',
    order: 1,
    featured: true,
    image: 'diagrams/graduation.svg',
    flow: ['Terraform', 'EKS', 'OWASP ZAP', 'CloudWatch'],
    title: 'Automated web vulnerability scanning platform on AWS',
    tags: 'AWS, Terraform, EKS, EC2, Docker, Nginx, PostgreSQL, OWASP ZAP, CloudWatch',
    desc: 'My graduation project, awarded Excellent Grade. A web application for automated vulnerability scanning, built twice: first on EC2 with Docker Compose behind a load balancer, then migrated to EKS with everything defined in Terraform.',
    problem: 'I wanted more than a basic VM deployment: automated provisioning, containerized workloads, security scanning running inside the platform, and monitoring from the first deploy instead of added afterwards.',
    approach: 'Approach 1: a VPC across two AZs, an Application Load Balancer, private EC2 instances in an Auto Scaling group (2 to 3), and a Docker Compose stack of Nginx, the backend, PostgreSQL, OWASP ZAP, Dependency-Check and Nikto. Approach 2: Terraform for the VPC, EKS 1.29, private nodes, three IAM roles, an encrypted EBS gp3 volume for PostgreSQL and the CloudWatch Container Insights addon. ZAP is only reachable inside the cluster, by internal DNS.',
    result: 'One terraform apply brings up the cluster and monitoring. Three problems worth the write-up: ZAP was OOMKilled until I raised its memory limit and excluded heavy file types, PVCs stayed Pending until the EBS CSI addon was ordered after the node group with depends_on, and the CloudWatch addon failed silently on timing.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/production-grade-eks-cluster-gp'
  },
  {
    id: 'p1',
    order: 2,
    image: 'diagrams/azure-gitops.svg',
    flow: ['commit', 'Azure DevOps', 'ACR', 'Argo CD', 'AKS'],
    title: 'GitOps delivery from Azure DevOps to AKS',
    tags: 'Azure DevOps, AKS, ACR, Argo CD, Docker, Bash',
    desc: 'A multi-stage Azure DevOps pipeline that builds the voting app, pushes the image to ACR, and rewrites the Kubernetes manifest so Argo CD rolls it out to AKS.',
    problem: 'Image builds and cluster state lived apart: the cluster was updated by hand, so what was running could not be traced back to a commit.',
    approach: 'A two-node AKS cluster with ACR attached to it. Build and push stages run on a self-hosted Linux agent, triggered by changes under vote/. A third stage runs a Bash script that rewrites the image tag in the manifest, commits it back to the repo, and lets Argo CD sync AKS from Git. The app is the Docker voting sample: vote, worker, result, Redis and PostgreSQL.',
    result: 'One commit now carries the image through ACR into the cluster with no kubectl by hand. Two things bit me: CRLF line endings in the Bash script, and pushing back from a detached HEAD.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/AzureDEVOPS-GitOps'
  },
  {
    id: 'p2',
    order: 3,
    image: 'diagrams/eks-argocd.svg',
    flow: ['Terraform', 'EKS', 'Argo CD', 'Prometheus'],
    title: 'EKS with Terraform, Argo CD and Prometheus',
    tags: 'Terraform, EKS, Argo CD, Prometheus, Grafana, MySQL, Jenkins',
    desc: 'The DEPI final project, built as a team (team 273): a Java application with MySQL on an EKS cluster built from Terraform, delivered by Argo CD and monitored with Prometheus and Grafana.',
    problem: 'Show the whole path from an empty AWS account to a monitored application, with the cluster and the deployments both defined in Git.',
    approach: 'Terraform for the VPC, two public subnets, internet gateway, security groups, IAM roles, the EKS cluster and a node group of four t3.micro nodes that can scale from 2 to 5. Manifests for the app, a MySQL StatefulSet, Prometheus with a scrape ConfigMap and Grafana, with an Argo CD Application watching the repo. CI runs on GitHub Actions and Jenkins with SonarQube and Nexus, and rewrites the image tag back into Git.',
    result: 'The cluster comes up from one apply and every later change ships by pushing to Git. The catch: Prometheus could not scrape the app until I added an inbound rule to the AWS security group. Terraform state is still local, and an S3 backend with DynamoDB locking is the next step for a team.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/final-project-depi/tree/main/eks'
  },
  {
    id: 'p3',
    order: 4,
    image: 'diagrams/k8s-local.svg',
    flow: ['MySQL', 'PetClinic', 'Prometheus', 'Grafana'],
    title: 'Full stack on Kubernetes with MySQL and dashboards',
    tags: 'Kubernetes, Minikube, MySQL, Prometheus, Grafana, Ingress',
    desc: 'A local cluster running the application against a MySQL StatefulSet, with a metrics exporter, two Grafana dashboards and clean local hostnames.',
    problem: 'A local stack that behaves like production: the app needs a database with real storage, and the database needs to be visible in metrics.',
    approach: 'MySQL as a StatefulSet with a headless service and a volume claim template, credentials in a Secret, and mysqld-exporter behind an init container that waits for MySQL. Prometheus scrapes three targets, Grafana runs JVM and MySQL dashboards, and nginx ingress with hosts entries gives petclinic.local, prometheus.local and grafana.local. A deploy script applies everything in the right order.',
    result: 'Two things mattered: deploy order, because the app crashloops until MySQL is up, and StatefulSet over Deployment so the volume stays with the pod across restarts.',
    link: 'https://github.com/abd-elrahman-mohamed-anter/k8s-db-prometheus-grafana-local-'
  },
  {
    id: 'p4',
    order: 5,
    image: 'diagrams/gitlab-terraform.svg',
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

// Smaller repositories, shown under the five case studies.
const GH = 'https://github.com/abd-elrahman-mohamed-anter/';
export const MORE = [
  { group: 'Kubernetes and GitOps', items: [
    { name: 'all-argo-spring', desc: 'Argo CD, Prometheus and Grafana on EKS, with Terraform and a ServiceMonitor', tech: 'EKS, Terraform, Argo CD', link: GH + 'all-argo-spring/tree/main/EKS_Terraform' },
    { name: 'k8s-argo', desc: 'Kubernetes with Argo CD on Minikube', tech: 'Argo CD, Shell', link: GH + 'k8s-argo' },
    { name: 'spring-with-eks', desc: 'Spring Boot on Amazon EKS, image pushed to ECR and exposed by a LoadBalancer', tech: 'EKS, ECR, eksctl', link: GH + 'spring-with-eks' },
    { name: 'minikube-spring-1', desc: 'Spring Boot on Minikube with actuator metrics and dashboards', tech: 'Minikube, Shell', link: GH + 'minikube-spring-1' }
  ]},
  { group: 'Terraform and infrastructure', items: [
    { name: 'terraform-all-weedingweb', desc: 'Full AWS infrastructure for a web application', tech: 'Terraform, AWS', link: GH + 'terraform-all-weedingweb' },
    { name: 'terraform-with-aws-1', desc: 'AWS infrastructure fundamentals', tech: 'Terraform, AWS', link: GH + 'terraform-with-aws-1' },
    { name: 'aws-demo1-ec2', desc: 'Flask application on AWS EC2', tech: 'Python, EC2', link: GH + 'aws-demo1-ec2' }
  ]},
  { group: 'CI/CD', items: [
    { name: 'jenkins-spring', desc: 'CI/CD pipeline for a Spring Boot application', tech: 'Jenkins, GitHub Actions', link: GH + 'jenkins-spring/tree/main/.github/workflows' }
  ]},
  { group: 'Docker', items: [
    { name: 'Docker--2', desc: 'Two PetClinic instances on separate MySQL databases and Docker networks, to show data isolation', tech: 'Docker Compose', link: GH + 'Docker--2' },
    { name: 'docker-4', desc: 'Docker volumes and persistence', tech: 'Docker', link: GH + 'docker-4' },
    { name: 'docker-5-update', desc: 'Docker with Prometheus and Grafana monitoring', tech: 'Docker, Prometheus', link: GH + 'docker-5-update' }
  ]},
  { group: 'Ansible', items: [
    { name: 'ansible-1', desc: 'Ansible fundamentals', tech: 'Ansible', link: GH + 'ansible-1' },
    { name: 'ansible-2', desc: 'Advanced playbooks', tech: 'Ansible', link: GH + 'ansible-2' }
  ]}
];
