import mongoose from "mongoose";

const assertObjectId = (id: string, message: string = "Invalid id"): void => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error(message);
    (err as any).statusCode = 400;
    throw err;
  }
};

export { assertObjectId };
