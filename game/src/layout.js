// Screen layout for the 1280 x 800 stage: header HUD, twin panels, footer.

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PANEL_Y = 132;
export const PANEL_X = [28, 662]; // left and right postcard origins
export const HINT_BUTTON = { x: 1128, y: 30, w: 124, h: 52 };
export const SCENE_BUTTONS = [0, 1, 2].map((i) => ({ x: 876 + i * 52, y: 84, w: 44, h: 22 }));

// Convert a stage point to panel space; null when outside both postcards.
export function stageToPanel(stageX, stageY) {
  for (let panel = 0; panel < 2; panel++) {
    const x = stageX - PANEL_X[panel];
    const y = stageY - PANEL_Y;
    if (x >= 0 && x < 590 && y >= 0 && y < 556) return { panel, x, y };
  }
  return null;
}

export function pointInRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
