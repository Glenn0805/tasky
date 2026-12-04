import React from "react";
import {
  DatePicker,
  DatePickerGroup,
  DatePickerPopover,
  DatePickerTrigger,
} from "../tailgrids/core/date-picker";
import { DateInput, DateSegment } from "../tailgrids/core/date-field";
import { CiCalendar } from "react-icons/ci";
import {
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeader,
  CalendarYearPicker,
  NavButton,
} from "../tailgrids/core/calendar";
import { DateValue } from "@internationalized/date";

interface Props {
  date?: any;
  setDate?: (value: any) => void;
  name?: string;
  minValue?: DateValue;
}
const AppDatePicker = ({ date, setDate, name, minValue }: Props) => {
  return (
    <DatePicker
      value={date}
      onChange={setDate}
      granularity="minute"
      className="w-72"
      aria-label={name || "date-picker"}
      name={name}
      minValue={minValue}
    >
      <DatePickerGroup>
        <DateInput>{(segment) => <DateSegment segment={segment} />}</DateInput>
        <DatePickerTrigger>
          <CiCalendar />
        </DatePickerTrigger>
      </DatePickerGroup>

      <DatePickerPopover>
        <Calendar aria-label="Select date">
          <CalendarHeader>
            <NavButton slot="previous" />
            <CalendarYearPicker />
            <NavButton slot="next" />
          </CalendarHeader>

          <CalendarGrid>
            <CalendarGridHeader />
            <CalendarGridBody>
              {(date) => <CalendarCell date={date} />}
            </CalendarGridBody>
          </CalendarGrid>
        </Calendar>
      </DatePickerPopover>
    </DatePicker>
  );
};

export default AppDatePicker;
