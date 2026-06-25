// בס"ד
export enum Role {
    ADMIN = "ADMIN",
    MODERATOR = "MODERATOR",
    PROFESSIONAL = "PROFESSIONAL",
    USER = "USER"
}

export enum Sector {
    CHASIDI = "CHASIDI",
    LITAI = "LITAI",
    SEFARADI = "SEFARADI",
    KLALI = "KLALI"
}

export interface User {
    id: string,
    name: string,
    role: Role,
    sector: Sector
}