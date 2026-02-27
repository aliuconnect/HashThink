export type ReceiverData = {
  user: {
    name: string;
    email: string;
    createdAt: string;
  };
  currencies: Array<{
    code: string;
    subtext: string;
    flag: string;
  }>;
};
