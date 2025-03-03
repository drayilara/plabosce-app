export default function getDeduplicatedConversation(conversation) {
  return conversation.filter(
    (turn, index, self) =>
      index === self.findIndex((t) => t.user === turn.user && t.ai === turn.ai)
  );
}
