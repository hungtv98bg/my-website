export interface PostItem {
  date: string;
  title: string;
  href: string;
}

export interface DeepDiveItem {
  title: string;
  href: string;
  image: string;
}

export interface ProjectItem {
  year: string;
  title: string;
  href: string;
  description: string;
  links: Array<{ label: string; href?: string }>;
}

