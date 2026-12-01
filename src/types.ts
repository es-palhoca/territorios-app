export interface Endereco {
  id: string;
  street: string;
  number: string;
  observations?: string;
  status?: string; // Optional field for backward compatibility
  statusComment?: string; // Temporary comment from the publisher
  statusDate?: string; // ISO Date string of when the status/comment was updated
  lat?: number;
  lng?: number;
  gps_status?: 'PENDING' | 'VERIFIED';
  mapsUrl?: string;
}

export interface Territorio {
  id: string;
  bairroId: string;
  name: string; // e.g., "6" or "TerritÃ³rio 6"
  type?: 'REGULAR' | 'CENSUS'; // REGULAR for addresses, CENSUS for mapping blocks
  instructions?: string; // Text for census limits or general instructions
  lastAssignedDate?: string; // ISO string
  enderecos: Endereco[];
}

export interface Bairro {
  id: string;
  name: string;
  territorios: Territorio[];
  manualOrder?: boolean;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  description: string;
  snapshot: Database;
}

export interface Database {
  bairros: Bairro[];
  city?: string;
  state?: string;
}





export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: string;
}

