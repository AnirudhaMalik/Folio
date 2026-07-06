export type RegisterUserParams = {
  username: string;
  email: string;
  password: string;
};

export type LoginUserParams = {
  email: string;
  password: string;
};

export type JwtPayload = {
  userId: string;
  email: string;
};
