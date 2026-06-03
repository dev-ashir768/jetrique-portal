'use client';

import * as React from 'react';
import { CalendarIcon } from 'lucide-react';
import {
  startOfWeek,
  endOfWeek,
  subDays,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  startOfDay,
  endOfDay,
} from 'date-fns';
import { toDate, formatInTimeZone } from 'date-fns-tz';
import { DateRange, Matcher } from 'react-day-picker';

import { cva, VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const multiSelectVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'bg-[#e5e6ea] text-secondary-foreground hover:bg-[#e5e6ea]/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
        active:
          'bg-green-100 text-green-800 border-transparent [a&]:hover:bg-green-200',
        inactive:
          'bg-red-100 text-red-600 border-transparent [a&]:hover:bg-red-200',
        input:
          'min-w-0 border border-input bg-transparent text-base shadow-xs transition-[color,box-shadow] outline-none text-foreground hover:bg-transparent text-left font-normal md:text-sm dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] justify-start',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'input-lg': 'h-10 w-full px-3 py-1',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
        'badge-lg':
          'h-7 min-w-[76px] rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface CalendarDatePickerProps
  extends
    React.HTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof multiSelectVariants> {
  id?: string;
  className?: string;
  date: DateRange;
  closeOnSelect?: boolean;
  numberOfMonths?: 1 | 2;
  yearsRange?: number;
  onDateSelect: (range: { from: Date; to: Date }) => void;
  isIcon?: boolean;
  align?: 'end' | 'center' | 'start';
  defaultDate?: DateRange;
  disabled?: Matcher | Matcher[];
}

export const CalendarDatePicker = React.forwardRef<
  HTMLButtonElement,
  CalendarDatePickerProps
>(
  (
    {
      id = 'calendar-date-picker',
      className,
      date,
      // closeOnSelect = false,
      numberOfMonths = 2,
      yearsRange = 10,
      isIcon = false,
      align = 'end',
      onDateSelect,
      variant,
      size,
      defaultDate,
      disabled,
      ...props
    },

    ref
  ) => {
    const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
    const [selectedRange, setSelectedRange] = React.useState<string | null>(
      numberOfMonths === 2 ? 'This Year' : 'Today'
    );
    const [tempDate, setTempDate] = React.useState<DateRange | undefined>(date);
    const [monthFrom, setMonthFrom] = React.useState<Date | undefined>(
      date?.from
    );
    const [yearFrom, setYearFrom] = React.useState<number | undefined>(
      date?.from?.getFullYear()
    );
    const [monthTo, setMonthTo] = React.useState<Date | undefined>(
      numberOfMonths === 2 ? date?.to : date?.from
    );
    const [yearTo, setYearTo] = React.useState<number | undefined>(
      numberOfMonths === 2 ? date?.to?.getFullYear() : date?.from?.getFullYear()
    );
    const [highlightedPart, setHighlightedPart] = React.useState<string | null>(
      null
    );

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    React.useEffect(() => {
      if (isPopoverOpen) {
        setTempDate(date);
        setMonthFrom(date?.from);
        setYearFrom(date?.from?.getFullYear());
        setMonthTo(numberOfMonths === 2 ? date?.to : date?.from);
        setYearTo(
          numberOfMonths === 2
            ? date?.to?.getFullYear()
            : date?.from?.getFullYear()
        );
      }
    }, [isPopoverOpen, date, numberOfMonths]);

    const handleClose = () => setIsPopoverOpen(false);

    // const handleTogglePopover = () => setIsPopoverOpen((prev) => !prev);

    const selectDateRange = (from: Date, to: Date, range: string) => {
      const startDate = startOfDay(toDate(from, { timeZone }));
      const endDate =
        numberOfMonths === 2 ? endOfDay(toDate(to, { timeZone })) : startDate;

      setTempDate({ from: startDate, to: endDate });
      setSelectedRange(range);
      setMonthFrom(from);
      setYearFrom(from.getFullYear());
      setMonthTo(to);
      setYearTo(to.getFullYear());
    };

    const handleDateSelect = (range: DateRange | undefined) => {
      if (range) {
        let from = startOfDay(toDate(range.from as Date, { timeZone }));
        let to = range.to ? endOfDay(toDate(range.to, { timeZone })) : from;
        if (numberOfMonths === 1) {
          if (range.from !== tempDate?.from) {
            to = from;
          } else {
            from = startOfDay(toDate(range.to as Date, { timeZone }));
          }
        }
        setTempDate({ from, to });
        setMonthFrom(from);
        setYearFrom(from.getFullYear());
        setMonthTo(to);
        setYearTo(to.getFullYear());
      }
      setSelectedRange(null);
    };

    const handleMonthChange = React.useCallback(
      (newMonthIndex: number, part: string) => {
        setSelectedRange(null);
        if (part === 'from') {
          if (yearFrom !== undefined) {
            if (newMonthIndex < 0 || newMonthIndex > yearsRange + 1) return;
            const newMonth = new Date(yearFrom, newMonthIndex, 1);
            const from =
              numberOfMonths === 2
                ? startOfMonth(toDate(newMonth, { timeZone }))
                : tempDate?.from
                  ? new Date(
                      tempDate.from.getFullYear(),
                      newMonth.getMonth(),
                      tempDate.from.getDate()
                    )
                  : newMonth;
            const to =
              numberOfMonths === 2
                ? tempDate?.to
                  ? endOfDay(toDate(tempDate.to, { timeZone }))
                  : endOfMonth(toDate(newMonth, { timeZone }))
                : from;
            if (from <= to) {
              setTempDate({ from, to });
              setMonthFrom(newMonth);
              setMonthTo(tempDate?.to);
            }
          }
        } else {
          if (yearTo !== undefined) {
            if (newMonthIndex < 0 || newMonthIndex > yearsRange + 1) return;
            const newMonth = new Date(yearTo, newMonthIndex, 1);
            const from = tempDate?.from
              ? startOfDay(toDate(tempDate.from, { timeZone }))
              : startOfMonth(toDate(newMonth, { timeZone }));
            const to =
              numberOfMonths === 2
                ? endOfMonth(toDate(newMonth, { timeZone }))
                : from;
            if (from <= to) {
              setTempDate({ from, to });
              setMonthTo(newMonth);
              setMonthFrom(tempDate?.from);
            }
          }
        }
      },
      [tempDate, yearFrom, yearTo, numberOfMonths, timeZone, yearsRange]
    );

    const today = new Date();

    const years = Array.from(
      { length: yearsRange + 1 },
      (_, i) => today.getFullYear() - yearsRange / 2 + i
    );

    const handleYearChange = React.useCallback(
      (newYear: number, part: string) => {
        setSelectedRange(null);
        if (part === 'from') {
          if (years.includes(newYear)) {
            const newMonth = monthFrom
              ? new Date(newYear, monthFrom ? monthFrom.getMonth() : 0, 1)
              : new Date(newYear, 0, 1);
            const from =
              numberOfMonths === 2
                ? startOfMonth(toDate(newMonth, { timeZone }))
                : tempDate?.from
                  ? new Date(
                      newYear,
                      newMonth.getMonth(),
                      tempDate.from.getDate()
                    )
                  : newMonth;
            const to =
              numberOfMonths === 2
                ? tempDate?.to
                  ? endOfDay(toDate(tempDate.to, { timeZone }))
                  : endOfMonth(toDate(newMonth, { timeZone }))
                : from;
            if (from <= to) {
              setTempDate({ from, to });
              setYearFrom(newYear);
              setMonthFrom(newMonth);
              setYearTo(tempDate?.to?.getFullYear());
              setMonthTo(tempDate?.to);
            }
          }
        } else {
          if (years.includes(newYear)) {
            const newMonth = monthTo
              ? new Date(newYear, monthTo.getMonth(), 1)
              : new Date(newYear, 0, 1);
            const from = tempDate?.from
              ? startOfDay(toDate(tempDate.from, { timeZone }))
              : startOfMonth(toDate(newMonth, { timeZone }));
            const to =
              numberOfMonths === 2
                ? endOfMonth(toDate(newMonth, { timeZone }))
                : from;
            if (from <= to) {
              setTempDate({ from, to });
              setYearTo(newYear);
              setMonthTo(newMonth);
              setYearFrom(tempDate?.from?.getFullYear());
              setMonthFrom(tempDate?.from);
            }
          }
        }
      },
      [tempDate, monthFrom, monthTo, numberOfMonths, timeZone, years]
    );

    const dateRanges = [
      { label: 'Today', start: today, end: today },
      { label: 'Yesterday', start: subDays(today, 1), end: subDays(today, 1) },
      {
        label: 'This Week',
        start: startOfWeek(today, { weekStartsOn: 1 }),
        end: endOfWeek(today, { weekStartsOn: 1 }),
      },
      {
        label: 'Last Week',
        start: subDays(startOfWeek(today, { weekStartsOn: 1 }), 7),
        end: subDays(endOfWeek(today, { weekStartsOn: 1 }), 7),
      },
      { label: 'Last 7 Days', start: subDays(today, 6), end: today },
      {
        label: 'This Month',
        start: startOfMonth(today),
        end: endOfMonth(today),
      },
      {
        label: 'Last Month',
        start: startOfMonth(subDays(today, today.getDate())),
        end: endOfMonth(subDays(today, today.getDate())),
      },
      { label: 'This Year', start: startOfYear(today), end: endOfYear(today) },
      {
        label: 'Last Year',
        start: startOfYear(subDays(today, 365)),
        end: endOfYear(subDays(today, 365)),
      },
    ];

    const handleMouseOver = (part: string) => {
      setHighlightedPart(part);
    };

    const handleMouseLeave = () => {
      setHighlightedPart(null);
    };

    const handleWheel = React.useCallback(
      (event: React.WheelEvent) => {
        event.preventDefault();
        setSelectedRange(null);
        if (highlightedPart === 'firstDay') {
          const newDate = new Date(tempDate?.from as Date);
          const increment = event.deltaY > 0 ? -1 : 1;
          newDate.setDate(newDate.getDate() + increment);
          if (newDate <= (tempDate?.to as Date)) {
            setTempDate({ from: newDate, to: new Date(tempDate?.to as Date) });
            setMonthFrom(newDate);
          } else if (newDate > (tempDate?.to as Date) && numberOfMonths === 1) {
            setTempDate({ from: newDate, to: newDate });
            setMonthFrom(newDate);
          }
        } else if (highlightedPart === 'firstMonth') {
          const currentMonth = monthFrom ? monthFrom.getMonth() : 0;
          const newMonthIndex = currentMonth + (event.deltaY > 0 ? -1 : 1);
          handleMonthChange(newMonthIndex, 'from');
        } else if (highlightedPart === 'firstYear' && yearFrom !== undefined) {
          const newYear = yearFrom + (event.deltaY > 0 ? -1 : 1);
          handleYearChange(newYear, 'from');
        } else if (highlightedPart === 'secondDay') {
          const newDate = new Date(tempDate?.to as Date);
          const increment = event.deltaY > 0 ? -1 : 1;
          newDate.setDate(newDate.getDate() + increment);
          if (newDate >= (tempDate?.from as Date)) {
            setTempDate({
              from: new Date(tempDate?.from as Date),
              to: newDate,
            });
            setMonthTo(newDate);
          }
        } else if (highlightedPart === 'secondMonth') {
          const currentMonth = monthTo ? monthTo.getMonth() : 0;
          const newMonthIndex = currentMonth + (event.deltaY > 0 ? -1 : 1);
          handleMonthChange(newMonthIndex, 'to');
        } else if (highlightedPart === 'secondYear' && yearTo !== undefined) {
          const newYear = yearTo + (event.deltaY > 0 ? -1 : 1);
          handleYearChange(newYear, 'to');
        }
      },
      [
        highlightedPart,
        tempDate,
        monthFrom,
        monthTo,
        yearFrom,
        yearTo,
        numberOfMonths,
        handleMonthChange,
        handleYearChange,
      ]
    );

    React.useEffect(() => {
      const firstDayElement = document.getElementById(`firstDay-${id}`);
      const firstMonthElement = document.getElementById(`firstMonth-${id}`);
      const firstYearElement = document.getElementById(`firstYear-${id}`);
      const secondDayElement = document.getElementById(`secondDay-${id}`);
      const secondMonthElement = document.getElementById(`secondMonth-${id}`);
      const secondYearElement = document.getElementById(`secondYear-${id}`);

      const elements = [
        firstDayElement,
        firstMonthElement,
        firstYearElement,
        secondDayElement,
        secondMonthElement,
        secondYearElement,
      ];

      const addPassiveEventListener = (element: HTMLElement | null) => {
        if (element) {
          element.addEventListener(
            'wheel',
            handleWheel as unknown as EventListener,
            {
              passive: false,
            }
          );
        }
      };

      elements.forEach(addPassiveEventListener);

      return () => {
        elements.forEach((element) => {
          if (element) {
            element.removeEventListener(
              'wheel',
              handleWheel as unknown as EventListener
            );
          }
        });
      };
    }, [highlightedPart, tempDate, id, handleWheel]);

    const formatWithTz = (date: Date, fmt: string) =>
      formatInTimeZone(date, timeZone, fmt);

    return (
      <>
        <style>
          {`
            .date-part {
              touch-action: none;
            }
          `}
        </style>
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date"
              ref={ref}
              {...props}
              className={cn(
                'w-auto',
                multiSelectVariants({ variant, size, className })
              )}
              suppressHydrationWarning
              size={size}
            >
              {isIcon && <CalendarIcon className="mr-2 h-4 w-4" />}
              <span>
                {date?.from ? (
                  date.to ? (
                    <>
                      <span
                        id={`firstDay-${id}`}
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('firstDay')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'dd')}
                      </span>{' '}
                      <span
                        id={`firstMonth-${id}`}
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('firstMonth')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'LLL')}
                      </span>
                      ,{' '}
                      <span
                        id={`firstYear-${id}`}
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('firstYear')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'y')}
                      </span>
                      {numberOfMonths === 2 && (
                        <>
                          {' - '}
                          <span
                            id={`secondDay-${id}`}
                            className={cn('date-part')}
                            onMouseOver={() => handleMouseOver('secondDay')}
                            onMouseLeave={handleMouseLeave}
                          >
                            {formatWithTz(date.to, 'dd')}
                          </span>{' '}
                          <span
                            id={`secondMonth-${id}`}
                            className={cn('date-part')}
                            onMouseOver={() => handleMouseOver('secondMonth')}
                            onMouseLeave={handleMouseLeave}
                          >
                            {formatWithTz(date.to, 'LLL')}
                          </span>
                          ,{' '}
                          <span
                            id={`secondYear-${id}`}
                            className={cn('date-part')}
                            onMouseOver={() => handleMouseOver('secondYear')}
                            onMouseLeave={handleMouseLeave}
                          >
                            {formatWithTz(date.to, 'y')}
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <span
                        id="day"
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('day')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'dd')}
                      </span>{' '}
                      <span
                        id="month"
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('month')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'LLL')}
                      </span>
                      ,{' '}
                      <span
                        id="year"
                        className={cn('date-part')}
                        onMouseOver={() => handleMouseOver('year')}
                        onMouseLeave={handleMouseLeave}
                      >
                        {formatWithTz(date.from, 'y')}
                      </span>
                    </>
                  )
                ) : (
                  <span className="text-muted-foreground">Pick a date</span>
                )}
              </span>
            </Button>
          </PopoverTrigger>
          {isPopoverOpen && (
            <PopoverContent
              className="w-auto p-0"
              align={align}
              avoidCollisions={false}
              style={{
                maxHeight: 'var(--radix-popover-content-available-height)',
                overflowY: 'auto',
              }}
            >
              <div className="flex">
                {numberOfMonths === 2 && (
                  <div className="hidden md:flex flex-col gap-1 px-3 pt-3 text-left border-r border-foreground/10">
                    {dateRanges.map(({ label, start, end }) => (
                      <Button
                        key={label}
                        variant="ghost"
                        size="sm"
                        className={cn(
                          'justify-start hover:bg-primary/90 hover:text-background',
                          selectedRange === label &&
                            'bg-primary text-background hover:bg-primary/90 hover:text-background'
                        )}
                        onClick={() => {
                          selectDateRange(start, end, label);
                        }}
                      >
                        {label}
                      </Button>
                    ))}
                  </div>
                )}
                <div className="flex flex-col py-3">
                  <div className="flex items-center gap-4 mx-3">
                    <div className="flex gap-2">
                      <Select
                        onValueChange={(value) => {
                          handleMonthChange(months.indexOf(value), 'from');
                          setSelectedRange(null);
                        }}
                        value={
                          monthFrom ? months[monthFrom.getMonth()] : undefined
                        }
                      >
                        <SelectTrigger className="hidden sm:flex w-30.5 focus:ring-0 focus:ring-offset-0 font-medium hover:bg-accent hover:text-accent-foreground">
                          <SelectValue placeholder="Month" />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month, idx) => (
                            <SelectItem key={idx} value={month}>
                              {month}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        onValueChange={(value) => {
                          handleYearChange(Number(value), 'from');
                          setSelectedRange(null);
                        }}
                        value={yearFrom ? yearFrom.toString() : undefined}
                      >
                        <SelectTrigger className="hidden sm:flex w-30.5 focus:ring-0 focus:ring-offset-0 font-medium hover:bg-accent hover:text-accent-foreground">
                          <SelectValue placeholder="Year" />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year, idx) => (
                            <SelectItem key={idx} value={year.toString()}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {numberOfMonths === 2 && (
                      <div className="flex gap-2">
                        <Select
                          onValueChange={(value) => {
                            handleMonthChange(months.indexOf(value), 'to');
                            setSelectedRange(null);
                          }}
                          value={
                            monthTo ? months[monthTo.getMonth()] : undefined
                          }
                        >
                          <SelectTrigger className="hidden sm:flex w-30.5 focus:ring-0 focus:ring-offset-0 font-medium hover:bg-accent hover:text-accent-foreground">
                            <SelectValue placeholder="Month" />
                          </SelectTrigger>
                          <SelectContent>
                            {months.map((month, idx) => (
                              <SelectItem key={idx} value={month}>
                                {month}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Select
                          onValueChange={(value) => {
                            handleYearChange(Number(value), 'to');
                            setSelectedRange(null);
                          }}
                          value={yearTo ? yearTo.toString() : undefined}
                        >
                          <SelectTrigger className="hidden sm:flex w-30.5 focus:ring-0 focus:ring-offset-0 font-medium hover:bg-accent hover:text-accent-foreground">
                            <SelectValue placeholder="Year" />
                          </SelectTrigger>
                          <SelectContent>
                            {years.map((year, idx) => (
                              <SelectItem key={idx} value={year.toString()}>
                                {year}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                  <div className="flex w-full">
                    <Calendar
                      mode="range"
                      defaultMonth={monthFrom}
                      month={monthFrom}
                      onMonthChange={setMonthFrom}
                      selected={tempDate}
                      onSelect={handleDateSelect}
                      numberOfMonths={numberOfMonths}
                      showOutsideDays={false}
                      disabled={disabled}
                      className={cn('w-full', className)}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 p-3 border-t">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    if (defaultDate && defaultDate.from) {
                      const from = defaultDate.from;
                      const to = defaultDate.to || from;
                      selectDateRange(from, to, 'Default');
                    } else {
                      selectDateRange(new Date(), new Date(), 'Today');
                    }
                  }}
                >
                  Reset
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => {
                    if (tempDate?.from && tempDate?.to) {
                      onDateSelect({ from: tempDate.from, to: tempDate.to });
                      handleClose();
                    }
                  }}
                >
                  Submit
                </Button>
              </div>
            </PopoverContent>
          )}
        </Popover>
      </>
    );
  }
);

CalendarDatePicker.displayName = 'CalendarDatePicker';
