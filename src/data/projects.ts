// src/data/projects.ts – a projektoldalak regisztere; új termék = új bejegyzés ide
import type { ProjectData } from './project';
import { myrate } from './myrate';
import { zumi } from './zumi';

export const projects: Record<string, ProjectData> = { myrate, zumi };
