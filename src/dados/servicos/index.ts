import type { Servico } from "../tipos";
import { BLUE } from "./blue";
import { CLOUD } from "./cloud";
import { DEV } from "./dev";
import { DFIR } from "./dfir";
import { GRC } from "./grc";
import { RED } from "./red";
import { REDES } from "./redes";
import { SUPORTE } from "./suporte";

export const SERVICOS: Servico[] = [...REDES, ...SUPORTE, ...BLUE, ...RED, ...CLOUD, ...GRC, ...DEV, ...DFIR];
