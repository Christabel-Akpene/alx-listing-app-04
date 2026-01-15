import type { NextApiRequest, NextApiResponse } from "next";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

export default function handler(req: NextApiRequest, res: NextApiResponse){
    const { id } = req.query;
    const property = PROPERTYLISTINGSAMPLE[Number(id)];
    res.status(200).json(property)
}