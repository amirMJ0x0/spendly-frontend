import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  ActionIcon,
  Box,
  Group,
  Popover,
  Text,
  TextInput,
  UnstyledButton,
} from "@mantine/core";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  JALALI_WEEKDAYS,
  buildJalaliMonthGrid,
  formatJalaliDate,
  formatJalaliLong,
  formatJalaliMonthLabel,
  isJalaliWeekend,
  toJalaliDate,
  toPersianDigits,
  todayIso,
} from "@/lib/jalali";

interface MonthView {
  year: number;
  month: number;
}

function viewOf(iso: string | null | undefined): MonthView {
  const parts = toJalaliDate(iso ?? todayIso());
  return parts
    ? { year: parts.year, month: parts.month }
    : { year: 1400, month: 1 };
}

function shiftMonth({ year, month }: MonthView, delta: number): MonthView {
  const total = year * 12 + (month - 1) + delta;
  return { year: Math.floor(total / 12), month: (total % 12) + 1 };
}

interface JalaliCalendarProps {
  view: MonthView;
  selected: string[];
  onViewChange: (view: MonthView) => void;
  onPick: (iso: string) => void;
  onClear?: () => void;
  onToday: () => void;
}

function JalaliCalendar({
  view,
  selected,
  onViewChange,
  onPick,
  onClear,
  onToday,
}: JalaliCalendarProps) {
  const cells = useMemo(
    () => buildJalaliMonthGrid(view.year, view.month),
    [view.year, view.month],
  );
  const today = todayIso();
  const [first, second] = selected;

  return (
    <Box w={272} p={12}>
      <Group justify="space-between" mb={8} wrap="nowrap">
        <ActionIcon
          variant="subtle"
          color="gray"
          aria-label="ماه قبل"
          onClick={() => onViewChange(shiftMonth(view, -1))}
        >
          <ChevronRight size={16} />
        </ActionIcon>

        <Text size="sm" fw={700} className="text-slate-800">
          {formatJalaliMonthLabel(view.year, view.month)}
        </Text>

        <ActionIcon
          variant="subtle"
          color="gray"
          aria-label="ماه بعد"
          onClick={() => onViewChange(shiftMonth(view, 1))}
        >
          <ChevronLeft size={16} />
        </ActionIcon>
      </Group>

      <div className="mb-1 grid grid-cols-7 gap-1">
        {JALALI_WEEKDAYS.map((weekday) => (
          <div
            key={weekday}
            className="flex h-7 items-center justify-center text-[11px] font-semibold text-slate-400"
          >
            {weekday}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, index) => {
          if (!cell) return <div key={`empty-${index}`} className="h-9 w-9" />;

          const { date: iso, day } = cell;
          const isSelected = iso === first || iso === second;
          const inRange =
            first != null && second != null && iso > first && iso < second;
          const isToday = iso === today;
          const isWeekend = isJalaliWeekend(iso);

          const stateClass = isSelected
            ? "bg-blue-600 font-bold text-white hover:bg-blue-700"
            : inRange
              ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
              : isWeekend
                ? "text-rose-500 hover:bg-slate-100"
                : "text-slate-700 hover:bg-slate-100";

          return (
            <UnstyledButton
              key={iso}
              onClick={() => onPick(iso)}
              aria-label={formatJalaliLong(iso)}
              aria-pressed={isSelected}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-[13px] tabular-nums transition-colors ${stateClass} ${
                isToday && !isSelected ? "ring-1 ring-blue-300" : ""
              }`}
            >
              {toPersianDigits(day)}
            </UnstyledButton>
          );
        })}
      </div>

      <Group justify="flex-end" mt={10} gap="xs">
        {onClear && (
          <Text
            size="xs"
            component="button"
            type="button"
            className="cursor-pointer text-slate-500 hover:text-slate-700"
            onClick={onClear}
          >
            پاک کردن
          </Text>
        )}
        <Text
          size="xs"
          component="button"
          type="button"
          className="cursor-pointer font-semibold text-blue-600 hover:text-blue-700"
          onClick={onToday}
        >
          امروز
        </Text>
      </Group>
    </Box>
  );
}

interface PickerShellProps {
  label?: string;
  placeholder?: string;
  withAsterisk?: boolean;
  error?: string;
  disabled?: boolean;
  displayValue: string;
  hasValue: boolean;
  opened: boolean;
  onOpenedChange: (opened: boolean) => void;
  onClear?: () => void;
  children: ReactNode;
}

function PickerShell({
  label,
  placeholder,
  withAsterisk,
  error,
  disabled,
  displayValue,
  hasValue,
  opened,
  onOpenedChange,
  onClear,
  children,
}: PickerShellProps) {
  return (
    <Popover
      opened={opened}
      onChange={onOpenedChange}
      position="bottom-start"
      shadow="md"
      radius="lg"
      withinPortal
    >
      <Popover.Target>
        <TextInput
          label={label}
          placeholder={placeholder}
          withAsterisk={withAsterisk}
          error={error}
          disabled={disabled}
          readOnly
          value={displayValue}
          leftSection={<CalendarDays size={16} />}
          rightSection={
            hasValue && onClear ? (
              <ActionIcon
                variant="subtle"
                color="gray"
                size="sm"
                aria-label="پاک کردن تاریخ"
                onClick={(event) => {
                  event.stopPropagation();
                  onClear();
                }}
              >
                <X size={14} />
              </ActionIcon>
            ) : undefined
          }
          onClick={() => onOpenedChange(!opened)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onOpenedChange(!opened);
            }
          }}
          className="cursor-pointer"
        />
      </Popover.Target>
      <Popover.Dropdown p={0}>{children}</Popover.Dropdown>
    </Popover>
  );
}

// ─────────────────────────────────────────────
// Single date
// ─────────────────────────────────────────────

export interface JalaliDatePickerProps {
  value: string | null;
  onChange: (value: string | null) => void;
  label?: string;
  placeholder?: string;
  withAsterisk?: boolean;
  error?: string;
  clearable?: boolean;
  disabled?: boolean;
}

export function JalaliDatePicker({
  value,
  onChange,
  label,
  placeholder = "انتخاب تاریخ",
  withAsterisk,
  error,
  clearable,
  disabled,
}: JalaliDatePickerProps) {
  const [opened, setOpened] = useState(false);
  const [view, setView] = useState<MonthView>(() => viewOf(value));

  const handleOpenChange = (next: boolean) => {
    if (next && value) setView(viewOf(value));
    setOpened(next);
  };

  const clear = () => {
    onChange(null);
    setOpened(false);
  };

  return (
    <PickerShell
      label={label}
      placeholder={placeholder}
      withAsterisk={withAsterisk}
      error={error}
      disabled={disabled}
      displayValue={value ? formatJalaliDate(value) : ""}
      hasValue={Boolean(value)}
      opened={opened}
      onOpenedChange={handleOpenChange}
      onClear={clearable ? clear : undefined}
    >
      <JalaliCalendar
        view={view}
        selected={value ? [value] : []}
        onViewChange={setView}
        onPick={(iso) => {
          onChange(iso);
          setOpened(false);
        }}
        onClear={clearable ? clear : undefined}
        onToday={() => {
          const today = todayIso();
          onChange(today);
          setView(viewOf(today));
          setOpened(false);
        }}
      />
    </PickerShell>
  );
}

// ─────────────────────────────────────────────
// Date range
// ─────────────────────────────────────────────

export interface JalaliDateRangePickerProps {
  value: [string | null, string | null];
  onChange: (value: [string | null, string | null]) => void;
  label?: string;
  placeholder?: string;
  withAsterisk?: boolean;
  error?: string;
  clearable?: boolean;
  disabled?: boolean;
}

export function JalaliDateRangePicker({
  value,
  onChange,
  label,
  placeholder = "از تاریخ تا تاریخ",
  withAsterisk,
  error,
  clearable = true,
  disabled,
}: JalaliDateRangePickerProps) {
  const [opened, setOpened] = useState(false);
  const [view, setView] = useState<MonthView>(() => viewOf(value[0]));
  const [pending, setPending] = useState<string | null>(null);

  const [start, end] = value;
  const complete = Boolean(start && end);

  const clear = () => {
    onChange([null, null]);
    setPending(null);
    setOpened(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setPending(null);
      setView(viewOf(start));
    }
    setOpened(next);
  };

  const handlePick = (iso: string) => {
    if (!pending) {
      setPending(iso);
      return;
    }

    const [from, to] = iso < pending ? [iso, pending] : [pending, iso];
    onChange([from, to]);
    setPending(null);
    setOpened(false);
  };

  const displayValue = complete
    ? `${formatJalaliDate(start)} - ${formatJalaliDate(end)}`
    : pending
      ? `${formatJalaliDate(pending)} - انتخاب تاریخ پایان`
      : "";

  const selected = complete
    ? [start as string, end as string]
    : pending
      ? [pending]
      : [];

  return (
    <PickerShell
      label={label}
      placeholder={placeholder}
      withAsterisk={withAsterisk}
      error={error}
      disabled={disabled}
      displayValue={displayValue}
      hasValue={complete || Boolean(pending)}
      opened={opened}
      onOpenedChange={handleOpenChange}
      onClear={clearable ? clear : undefined}
    >
      <JalaliCalendar
        view={view}
        selected={selected}
        onViewChange={setView}
        onPick={handlePick}
        onClear={clearable ? clear : undefined}
        onToday={() => {
          const today = todayIso();
          setView(viewOf(today));
          handlePick(today);
        }}
      />
    </PickerShell>
  );
}
