export const serverApi: string = `${process.env.REACT_APP_API_URL}`;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
};

// Chegirmali narx (backend'dagi bilan bir xil formula): 129000 va 30 => 90300
export const getSalePrice = (price: number, discount: number = 0): number => {
  return Math.round((price * (100 - discount)) / 100);
};
