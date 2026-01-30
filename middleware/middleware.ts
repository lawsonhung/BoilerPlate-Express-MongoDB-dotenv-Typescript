import type { Request, Response } from "express";

export const logReq = (req: Request, res: Response, next: any) => {
  console.log(`${req.method} -- ${req.url} == ${new Date().toLocaleTimeString()}`);
  next();
};

export const globalErr = (err: any, _req: Request, res: Response, _next: any) => {
  res.status(err.status || 500).json({ error: `❌ Error: ${err.message}` });
};