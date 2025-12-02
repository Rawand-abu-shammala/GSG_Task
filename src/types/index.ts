// Basic pagination and API info returned from the Rick and Morty API.
export interface Info {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

// Represents a single character entity from the API.
// Includes basic info, locations, profile image, and all episode URLs.
export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: { name: string; url: string };
    location: { name: string; url: string };
    image: string;
    episode: string[];
    url: string;
    created: string;
}

// Represents the response structure when fetching multiple characters.
// Includes both the characters array and pagination info.
export interface CharactersResponse {
    info: Info;
    results: Character[];
}

// Represents a single episode entity.
// Includes episode metadata and all character URLs that appear in it.
export interface Episode {
    id: number;
    name: string;
    air_date: string;
    episode: string;
    characters: string[];
    url: string;
    created: string;
}
