// src/data/brands.ts
export type Brand = {
  name: string;
  logo: string;
  url?: string;
};

export const brands: Brand[] = [
  {
    name: "Orange",
    logo: "/brands/orange.svg",
    url: "https://www.orange.tn",
  },
  {
    name: "Keyrus",
    logo: "/brands/keyrus.png",
    url: "https://jobs.keyrus.tn/",
  },
  {
    name: "Maroc Telecom",
    logo: "/brands/maroc-telecom.svg",
    url: "https://www.iam.ma",
  },
  {
    name: "Wafacash",
    logo: "/brands/wafacash.png",
    url: "https://www.wafacash.ma/fr",
  },
  {
    name: "Royal Air Maroc",
    logo: "/brands/royal-air-maroc.svg",
    url: "https://www.royalairmaroc.com",
  },
  {
    name: "ATIB Bank",
    logo: "/brands/atib-bank.svg",
    url: "https://atib.ly/",
  }
];
