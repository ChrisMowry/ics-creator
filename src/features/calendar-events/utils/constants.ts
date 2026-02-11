import type { Category } from "../types";

export const CATAGORIES: Category[] = ["HOLIDAY", 
    "NO-SCHOOL", 
    "SNOW-MAKE-UP",
    "NO-LATE-START", 
    "EARLY-RELEASE", 
    "EVENT", 
    "FIRST-LAST-DAY"];


export const COLORS: Record<Category, string> = {
    "HOLIDAY": "#9A9A9A",
    "NO-SCHOOL": "#FBC02D",
    "SNOW-MAKE-UP": "#E53935",
    "NO-LATE-START":"#FFA500",
    "EARLY-RELEASE": "#43A047",
    "EVENT": "#8E24AA",
    "FIRST-LAST-DAY": "#039BE5",
};