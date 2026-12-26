/**
 * Comportamiento adaptado de Kokonut UI (https://kokonutui.com), licencia MIT, © 2025 kokonutUI.
 * Rehecho con los tokens de este sistema y con etapas reales. Ver LICENSE-kokonutui.txt.
 */
import { useLocale } from './locale';
import { Mark } from './mark';
import type { TaskListProps } from './types';

export function TaskList({ title, tasks }: TaskListProps) {
  const { t } = useLocale();
  const done = tasks.filter((task) => task.status === 'done').length;
  return (
    <section className="wl-panel" aria-label={title}>
      <p className="wl-panel-head"><span className="wl-text-subtitle">{title}</span><span className="wl-text-caption wl-time">{done} {t.of} {tasks.length}</span></p>
      <ul className="wl-steps">
        {tasks.map((task) => (
          <li key={task.id} className="wl-step wl-enter" data-status={task.status}>
            <Mark status={task.status} /><span className="wl-step-text">{task.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
