export type Offer = {
  img: string;
  offer: string;
};

export type OffersProps = {
  offers: Offer[];
};

export type Project = {
  imgWeb: string;
  webTitle: string;
  webUrl: string;
};

export interface Stacks {
  stackImage: string;
}

export interface Testimonies {
  name: string;
  occupation: string;
  testimony: string;
}
