/** 플레이어는 늘 색과 이름을 함께 보여 준다. 순서는 색을 헷갈리기 어렵게 섞어 두었다. */
export const PLAYER_COLORS = [
  { id: "red", name: "빨강", value: "#E5484D", ink: "#FFFFFF" },
  { id: "blue", name: "파랑", value: "#2F6FDE", ink: "#FFFFFF" },
  { id: "yellow", name: "노랑", value: "#FFC93C", ink: "#2B2A5A" },
  { id: "green", name: "초록", value: "#2E8B4A", ink: "#FFFFFF" },
  { id: "purple", name: "보라", value: "#8450C7", ink: "#FFFFFF" },
  { id: "orange", name: "주황", value: "#F58A1F", ink: "#2B2A5A" },
  { id: "sky", name: "하늘", value: "#7CCBF2", ink: "#2B2A5A" },
  { id: "pink", name: "분홍", value: "#F59BC1", ink: "#2B2A5A" },
  { id: "black", name: "검정", value: "#2B2A3A", ink: "#FFFFFF" },
  { id: "white", name: "하양", value: "#FFFFFF", ink: "#2B2A5A" },
  { id: "brown", name: "갈색", value: "#8A5A36", ink: "#FFFFFF" },
  { id: "mint", name: "민트", value: "#6FD6BE", ink: "#2B2A5A" },
] as const;

export function colorOf(id: string) {
  return PLAYER_COLORS.find((color) => color.id === id) ?? PLAYER_COLORS[0];
}

export function nextColor(used: string[]): string {
  return (PLAYER_COLORS.find((color) => !used.includes(color.id)) ?? PLAYER_COLORS[used.length % PLAYER_COLORS.length]).id;
}
