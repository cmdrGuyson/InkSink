export const ChatActionEvent = {
  REFINE_IN_CHAT: "refine-in-chat",
};

export type ChatActionEventPayload = {
  payload: {
    type: "selection";
    selection: string;
  };
};
