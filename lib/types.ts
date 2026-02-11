// Types shared across the application

export interface Breed {
  $id: string;
  name: string;
  order: number;
}

export interface Photo {
  $id: string;
  breedId: string;
  fileId: string;
  caption: string;
  order: number;
}

export interface SiteContent {
  $id: string;
  key: string;
  value: string;
}
