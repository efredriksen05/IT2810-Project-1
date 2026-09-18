export type Character = {
  id: number;
  name: string;
  species: string;
  status: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
};
