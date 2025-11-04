export interface Service {
  name: string;
  description?: string;
  duration: number;
  price: number;
}

export interface ServiceCategory {
  title: string;
  items: Service[];
}
