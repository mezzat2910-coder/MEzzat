
import React from "react";
import { IconName } from "./components/ui/Icon";

export type SheetData = (string | number)[][];

export type ToolId = 'merge' | 'splitFile' | 'translate' | 'splitName' | 'clean' | 'convert' | 'stats' | 'calendar';

export interface Tool {
  id: ToolId;
  icon: IconName;
  component: React.ComponentType;
}
