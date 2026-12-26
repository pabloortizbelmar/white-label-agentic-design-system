// Generado por scripts/build.mjs desde contracts/. No se edita a mano.
import type { ReactNode } from 'react';

export type Cell = string | number | boolean | null | undefined;
export type Row = Record<string, Cell>;
export type ColumnFormat = 'text' | 'number' | 'percent' | 'date';
export interface Column { key: string; label: string; format?: ColumnFormat }
export interface Change { field: string; before: string | number; after: string | number }
export type IconName = IconProps['name'];

/** Agrupa lo que pertenece a un mismo tema. */
export interface CardProps {
  /** El tema, en pocas palabras. */
  title?: string;
  /** Las piezas que van dentro. */
  children: ReactNode;
}

/** Apila piezas de arriba abajo, en el orden en que se leen. */
export interface ColumnProps {
  /** Las piezas que van dentro. */
  children: ReactNode;
  /** Aire entre las piezas. Por defecto: md. */
  spacing?: 'sm' | 'md' | 'lg';
}

/** Una línea entre dos temas que se siguen. */
export interface DividerProps {}

/** Pone piezas lado a lado; en pantallas angostas pasa a columna. */
export interface RowProps {
  /** Las piezas que van dentro. */
  children: ReactNode;
  /** Aire entre las piezas. Por defecto: md. */
  spacing?: 'sm' | 'md' | 'lg';
}

/** Un dibujo que acompaña a una palabra. */
export interface IconProps {
  /** El dibujo, de un conjunto cerrado. */
  name: 'arrow-right' | 'arrow-up' | 'bike' | 'bookmark' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'close' | 'edit' | 'external' | 'info' | 'minus' | 'plus' | 'refresh' | 'search' | 'settings' | 'stop' | 'trash' | 'undo' | 'warning';
  /** 16, 20 o 24 px. Por defecto: md. */
  size?: 'sm' | 'md' | 'lg';
  /** Solo si el dibujo va sin texto al lado. */
  label?: string;
}

/** Lleva a otro lugar. */
export interface LinkProps {
  /** A dónde lleva. */
  label: string;
  /** La dirección. */
  href: string;
  /** Abre otro sitio y lo avisa. Por defecto: false. */
  external?: boolean;
}

/** El estado de una cosa, en una palabra. */
export interface StatusTagProps {
  /** El estado, escrito. */
  label: string;
  /** Lo normal va en neutral. Por defecto: neutral. */
  tone?: 'neutral' | 'success' | 'warning' | 'error';
}

/** Título, explicación o nota. */
export interface TextProps {
  /** Lo que se lee. */
  text: string;
  /** El papel del texto, no su tamaño. Por defecto: body. */
  variant?: 'title' | 'subtitle' | 'body' | 'caption';
}

/** Hace algo, y dice qué. */
export interface ButtonProps {
  /** Verbo y objeto. */
  label: string;
  /** Un solo primary por vista. Por defecto: primary. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** 36, 44 o 52 px de alto. Por defecto: md. */
  size?: 'sm' | 'md' | 'lg';
  /** Dibujo antes del texto. */
  iconStart?: IconName;
  /** Trabajando: no acepta otro toque. Por defecto: false. */
  busy?: boolean;
  /** Con el motivo escrito al lado. Por defecto: false. */
  disabled?: boolean;
  /** Qué pasa al apretarlo. */
  onClick?: () => void;
}

/** Una acción conocida, sin texto a la vista. */
export interface IconButtonProps {
  /** El nombre que se anuncia. */
  label: string;
  /** El dibujo. */
  icon: IconName;
  /** 36, 44 o 52 px. Por defecto: md. */
  size?: 'sm' | 'md' | 'lg';
  /** No disponible. Por defecto: false. */
  disabled?: boolean;
  /** Qué pasa al apretarlo. */
  onClick?: () => void;
}

/** Sí o no, sobre una cosa. */
export interface CheckboxProps {
  /** Lo que se acepta o se activa. */
  label: string;
  /** Marcado. */
  checked: boolean;
  /** Recibe el valor nuevo. */
  onChange: (checked: boolean) => void;
  /** Una aclaración. */
  hint?: string;
  /** No disponible. Por defecto: false. */
  disabled?: boolean;
}

/** Elegir una opción entre pocas. */
export interface SelectorProps {
  /** Qué se elige. */
  label: string;
  /** Valor y texto de cada opción. */
  options: { value: string; label: string }[];
  /** La elegida. */
  value: string;
  /** Recibe el valor elegido. */
  onChange: (value: string) => void;
  /** segmented hasta cuatro; menu con más. Por defecto: segmented. */
  variant?: 'segmented' | 'menu';
  /** Esconde la etiqueta a la vista, no al lector. Por defecto: false. */
  hideLabel?: boolean;
}

/** Una respuesta corta, escrita. */
export interface TextInputProps {
  /** Qué se pide. */
  label: string;
  /** El texto actual. */
  value: string;
  /** Recibe el texto nuevo. */
  onChange: (value: string) => void;
  /** Elige el teclado del teléfono. Por defecto: text. */
  type?: 'text' | 'email' | 'search' | 'number';
  /** Un ejemplo, nunca la etiqueta. */
  placeholder?: string;
  /** Ayuda antes de escribir. */
  hint?: string;
  /** Qué corregir. */
  error?: string;
  /** Hay que llenarlo. Por defecto: false. */
  required?: boolean;
  /** No disponible. Por defecto: false. */
  disabled?: boolean;
}

/** Una serie: cómo evoluciona o cómo se compara. */
export interface ChartProps {
  /** Qué se está mirando. */
  title: string;
  /** line para tiempo; bar para comparar. */
  kind: 'line' | 'bar';
  /** Las filas. */
  data: Row[];
  /** La columna de las categorías. */
  xKey: string;
  /** La columna de las cifras. */
  yKey: string;
  /** La conclusión, en una frase. */
  summary: string;
}

/** Filas para comparar con exactitud. */
export interface DataTableProps {
  /** Qué muestra la tabla. */
  caption: string;
  /** Clave, texto y formato de cada columna. */
  columns: Column[];
  /** Las filas. */
  rows: Row[];
}

/** De dos a cuatro cifras que se leen juntas. */
export interface KpiStripProps {
  /** Solo MetricCard. */
  children: ReactNode;
}

/** Una cifra con su unidad y contra qué se compara. */
export interface MetricCardProps {
  /** Qué mide, con su unidad. */
  label: string;
  /** La cifra, ya con formato. */
  value: string;
  /** El cambio. */
  delta?: string;
  /** Contra qué se compara. */
  comparison?: string;
  /** Si el cambio es bueno o malo. Por defecto: neutral. */
  tone?: 'neutral' | 'success' | 'error';
}

/** De dónde salen las cifras y de cuándo son. */
export interface SourceNoteProps {
  /** El sistema o el informe. */
  source: string;
  /** Qué días cubre. */
  period?: string;
  /** La última actualización. */
  updatedAt?: string;
}

/** Las versiones de un mismo mensaje, sin perder ninguna. */
export interface BranchesProps {
  /** Qué se está comparando. */
  label: string;
  /** Cuántas versiones hay. */
  count: number;
  /** La versión visible, desde 0. */
  index: number;
  /** La versión que se quiere ver. */
  onSelect: (index: number) => void;
  /** La versión visible. */
  children: ReactNode;
}

/** Lo que dijo cada parte. */
export interface ChatMessageProps {
  /** La persona va en burbuja; el agente, sin ella. */
  from: 'user' | 'agent';
  /** Texto o una respuesta con piezas. */
  children: ReactNode;
}

/** Un punto guardado del trabajo al que se puede volver. */
export interface CheckpointProps {
  /** Qué había en ese punto. */
  label: string;
  /** Cuándo se guardó o qué incluye. */
  detail?: string;
  /** Si se volvió a este punto. Por defecto: saved. */
  status?: 'saved' | 'restored';
  /** Vuelve a este punto. */
  onRestore: () => void;
  /** Recupera lo que venía después. */
  onRedo?: () => void;
}

/** Una respuesta donde cada afirmación muestra de dónde sale. */
export interface CitedTextProps {
  /** El texto por partes; `cite` lleva los id de sus fuentes. */
  parts: { text: string; cite?: string[] }[];
  /** Las fuentes, en el orden en que se numeran. */
  sources: { id: string; title: string; url?: string; snippet?: string }[];
}

/** El campo donde se le escribe al agente. */
export interface ComposerProps {
  /** El nombre del campo. */
  label: string;
  /** Ejemplos que rotan mientras está vacío. */
  ideas?: string[];
  /** El agente trabaja: el botón detiene. Por defecto: false. */
  busy?: boolean;
  /** Recibe lo escrito. */
  onSend: (text: string) => void;
  /** Detiene la respuesta. */
  onStop?: () => void;
}

/** Hasta tres preguntas para seguir. */
export interface FollowupsProps {
  /** Preguntas cortas, escritas como las diría la persona. */
  items: string[];
  /** Recibe la pregunta elegida. */
  onSelect?: (text: string) => void;
}

/** Lo que el agente recuerda de ti, para corregirlo u olvidarlo. */
export interface MemoryProps {
  /** Los recuerdos. Con `forgotten` se ve tachado y se puede deshacer. */
  items: { id: string; text: string; source?: string; forgotten?: boolean }[];
  /** Guarda el texto corregido. */
  onEdit: (id: string, text: string) => void;
  /** Olvida un recuerdo. */
  onForget: (id: string) => void;
  /** Recupera un recuerdo olvidado. */
  onUndo: (id: string) => void;
}

/** Lo que escribiste mientras el agente trabajaba, a la espera de su turno. */
export interface MessageQueueProps {
  /** Los mensajes, en el orden en que se enviarán. */
  messages: { id: string; text: string }[];
  /** Quita un mensaje. */
  onRemove: (id: string) => void;
  /** Guarda el texto corregido. */
  onEdit?: (id: string, text: string) => void;
  /** Sube un mensaje un lugar. */
  onMoveUp?: (id: string) => void;
  /** Detiene lo actual y envía este mensaje. */
  onSendNow?: (id: string) => void;
}

/** Los pasos que el agente va a seguir y por dónde va. */
export interface PlanProps {
  /** Qué se quiere lograr. */
  title: string;
  /** Los pasos, en orden, con su estado real. */
  steps: { id: string; title: string; detail?: string; status: 'pending' | 'running' | 'done' | 'error' }[];
  /** El plan todavía se está escribiendo. Por defecto: false. */
  drafting?: boolean;
}

/** Un cambio que solo ocurre si la persona lo aprueba. */
export interface ProposalProps {
  /** Qué va a cambiar. */
  title: string;
  /** Por qué se propone. */
  reason: string;
  /** De uno a cinco cambios, con antes y después. Todos o ninguno. */
  changes: Change[];
  /** Una propuesta que la app ya registró. Se muestra y se aplica lo registrado. */
  proposalId: string;
  /** Lo decide la app, nunca el agente. Por defecto: pending. */
  status?: 'pending' | 'applying' | 'applied' | 'dismissed' | 'undone' | 'error';
  /** La persona aprobó. */
  onApply?: () => void;
  /** La persona dijo ahora no. */
  onDismiss?: () => void;
  /** La persona deshace. */
  onUndo?: () => void;
}

/** Qué consultó el agente para responder. */
export interface ReasoningProps {
  /** Los pasos reales, en orden. */
  steps: { id: string; text: string; source?: string }[];
  /** Todavía trabaja. Por defecto: false. */
  running?: boolean;
  /** Cuánto tardó. */
  seconds?: number;
}

/** Las fuentes de una respuesta, plegadas en una línea. */
export interface SourceListProps {
  /** Las fuentes. Solo se enlazan direcciones http o https. */
  sources: { id: string; title: string; url?: string; snippet?: string }[];
  /** Parte abierta. Por defecto: false. */
  defaultOpen?: boolean;
}

/** Una respuesta que se lee mientras llega. */
export interface StreamingTextProps {
  /** Lo recibido hasta ahora. */
  text: string;
  /** Todavía está llegando. Por defecto: false. */
  streaming?: boolean;
}

/** Las tareas del agente: las hechas y las que faltan. */
export interface TaskListProps {
  /** El nombre de la lista. */
  title: string;
  /** Las tareas. Se pueden sumar mientras trabaja. */
  tasks: { id: string; text: string; status: 'pending' | 'running' | 'done' | 'error' }[];
}

/** Una espera corta que dice en qué etapa va. */
export interface TextLoadingProps {
  /** Qué se espera, para el lector de pantalla. No cambia. */
  label: string;
  /** Las etapas reales, en orden. */
  texts: string[];
  /** La etapa en curso, desde 0, según los eventos de la app. Sin ella, avanza sola hasta la última. */
  current?: number;
  /** Milisegundos entre etapas cuando avanza sola. Por defecto: 1600. */
  interval?: number;
  /** Muestra los segundos que lleva. Por defecto: false. */
  showElapsed?: boolean;
}

/** Dice en qué está el agente mientras esperas. */
export interface ThinkingIndicatorProps {
  /** La etapa real, en una frase corta. */
  label: string;
}

/** Las consultas que hizo el agente, con su resultado y su tiempo. */
export interface ToolCallsProps {
  /** Las consultas reales, en orden. Si una falla, `result` dice qué pasó. */
  calls: { id: string; label: string; detail?: string; status: 'running' | 'done' | 'error'; result?: string; seconds?: number }[];
}

/** Una decisión que detiene lo demás. */
export interface DialogProps {
  /** Está abierto. */
  open: boolean;
  /** La consecuencia. */
  title: string;
  /** La explicación. */
  children: ReactNode;
  /** El verbo de lo que hará. */
  confirmLabel: string;
  /** Borra algo o no se puede deshacer. Por defecto: false. */
  danger?: boolean;
  /** La persona confirmó. */
  onConfirm: () => void;
  /** La persona salió. */
  onClose: () => void;
}

/** Todavía no hay nada, y qué hacer para que haya. */
export interface EmptyStateProps {
  /** Qué falta. */
  title: string;
  /** Cómo se llena. */
  detail?: string;
  /** El primer paso. */
  actionLabel?: string;
  /** Da el primer paso. */
  onAction?: () => void;
}

/** Algo falló, y cómo seguir. */
export interface ErrorStateProps {
  /** Qué pasó. */
  title: string;
  /** Qué se conserva o qué hacer. */
  detail?: string;
  /** Intenta de nuevo. */
  onRetry?: () => void;
}

/** Guarda el lugar de lo que está cargando. */
export interface SkeletonProps {
  /** La forma de lo que viene. Por defecto: text. */
  shape?: 'text' | 'card' | 'chart' | 'table';
}

/** Confirma algo que ya pasó. */
export interface ToastProps {
  /** Qué pasó. */
  message: string;
  /** El resultado. Por defecto: success. */
  tone?: 'success' | 'warning' | 'error';
  /** Una salida, como deshacer. */
  actionLabel?: string;
  /** Qué hace la salida. */
  onAction?: () => void;
  /** Cierra el aviso. */
  onClose: () => void;
}
