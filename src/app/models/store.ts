export class Store {
  Name: string;
  branches: string[];
  Logo: string;

  constructor(n: string, branches: string[], logo: string) {
    this.Name = n;
    this.branches = branches;
    this.Logo = logo;
  }
} 
