export interface DataChat {
  conversation_id: number;
  name: any;
  last_message: LastMessage;
  participants: Participant[];
  unread_count: number;
}

export interface LastMessage {
  id: number;
  message: string;
  created_at: string;
  sender: Sender;
  receiver: Receiver;
}

export interface Sender {
  id: number;
  name: string;
  profile_url: string;
}

export interface Receiver {
  id: number;
  name: string;
  profile_url: string;
}

export interface Participant {
  id: number;
  name: string;
  profile_url: string;
}

export interface DataListChat {
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data: DataChat[];
}

// ============================= //
// ======= DETAIL CHAT ========= //
// ============================= //

export interface Conversation {
  id: number;
  name: any;
  created_at: string;
  participants: {
    id: number;
    name: string;
    email: string;
    profile_url: string;
  }[];
  total_messages: number;
  unread_count: number;
}

export interface Participant {
  id: number;
  name: string;
  email: string;
  profile_url: string;
}

export interface Message {
  id: number;
  message: string;
  created_at: string;
  status: string;
  is_delivered: boolean;
  is_read: boolean;
  sender: Sender;
  receiver: Receiver;
  attachments: {
    id: number;
    file_url: string;
    file_type: string;
  }[];
}

export interface Sender {
  id: number;
  name: string;
  profile_url: string;
}

export interface Receiver {
  id: number;
  name: string;
  profile_url: string;
}

export interface DetailChat {
  conversation: Conversation;
  messages: Message[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
