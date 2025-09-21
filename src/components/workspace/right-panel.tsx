import { Chat } from "@/components/chat";
import type { Editor as TiptapEditor } from "@tiptap/react";
import type useChat from "@/hooks/use-chat";

interface RightPanelProps {
  documentId?: string;
  editor: TiptapEditor | null;
  isInDrawer?: boolean;
  chatApi: ReturnType<typeof useChat>;
}

export const RightPanel = ({
  documentId,
  editor,
  isInDrawer,
  chatApi,
}: RightPanelProps) => {
  return (
    <div className="h-full bg-background ">
      <Chat chatApi={chatApi} isInDrawer={isInDrawer} />
    </div>
  );
};
