import { Request } from "express";

export const getQueryString = (req: Request, key: string): string | undefined => {
  const value = req.query[key];
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0) return String(value[0]);
  return undefined;
};

export const getQueryParam = (req: Request, key: string): string | number | undefined => {
  const value = req.query[key];
  if (typeof value === "string") return value;
  if (typeof value === "number") return value;
  if (Array.isArray(value) && value.length > 0) {
    const first = value[0];
    if (typeof first === "string") return first;
    if (typeof first === "number") return first;
    return String(first);
  }
  return undefined;
};

export const getQueryBoolean = (req: Request, key: string): boolean | undefined => {
  const value = req.query[key];
  if (typeof value === "boolean") return value;
  if (typeof value === "string") return value === "true";
  if (Array.isArray(value) && value.length > 0) {
    const first = String(value[0]);
    return first === "true";
  }
  return undefined;
};

export const getParam = (req: Request, key: string): string => {
  const value = req.params[key];
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0) return String(value[0]);
  return "";
};
