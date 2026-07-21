import { CalendarDays, Clock3, History } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import timerStorage from '@/lib/localStorage';
import {
  formatDuration,
  groupSessionsByDay,
} from './utils';
import { findPreset } from '../Timer/preset';

const dayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
});

const Sessions = () => {
  const days = groupSessionsByDay(timerStorage.getHistoricSessions());

  return (
    <div className="mx-auto w-full max-w-3xl py-4 md:py-8">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-primary">Your progress</p>
        <h1 className="text-3xl font-semibold tracking-tight">Session history</h1>
        <p className="mt-2 text-muted-foreground">
          A daily view of the focused time you have completed.
        </p>
      </div>

      {days.length === 0 ? (
        <Card className="items-center px-6 py-14 text-center">
          <span className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
            <History className="size-6" aria-hidden="true" />
          </span>
          <h2 className="font-heading text-base font-medium">No sessions yet</h2>
          <p className="max-w-sm text-muted-foreground">
            Start a timer and press Stop when you are done. Your focused time will
            appear here.
          </p>
        </Card>
      ) : (
        <div className="space-y-5">
          {days.map((day) => (
            <Card
              key={day.dateKey}
              className="gap-0 py-0"
              role="region"
              aria-labelledby={`day-${day.dateKey}`}
            >
              <CardHeader className="flex-row items-center justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <CalendarDays className="size-5" aria-hidden="true" />
                  </span>
                  <h2
                    id={`day-${day.dateKey}`}
                    className="truncate font-heading text-base font-medium"
                  >
                    {dayFormatter.format(day.date)}
                  </h2>
                </div>
                <div className="shrink-0 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
                  <span className="sr-only">Total worked: </span>
                  {formatDuration(day.totalSeconds)}
                </div>
              </CardHeader>
              <CardContent
                className="divide-y divide-border px-5 sm:px-6"
                role="list"
              >
                {day.sessions.map((session) => (
                  <div
                    key={`${session.startAt}-${session.endAt}`}
                    className="flex items-center justify-between gap-4 py-4"
                    role="listitem"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                        <Clock3 className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {findPreset(session.preset).label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Completed at{' '}
                          {timeFormatter.format(new Date(session.endAt))}
                        </p>
                      </div>
                    </div>
                    <p className="shrink-0 font-medium tabular-nums">
                      {formatDuration(session.durationSeconds)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sessions;
