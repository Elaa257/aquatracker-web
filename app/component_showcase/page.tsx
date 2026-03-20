"use client";

import Button from "@/components/basic/button";
import Checkbox from "@/components/basic/checkbox";
import CheckboxList from "@/components/basic/checkbox_list";
import DateInput from "@/components/basic/date_input";
import DatePicker from "@/components/basic/datepicker";
import Dropdown from "@/components/basic/dropdown";
import Modal from "@/components/basic/modal";
import MultiSelect from "@/components/basic/multi_select";
import Pagination from "@/components/basic/pagination";
import TabBar from "@/components/basic/tab_bar";
import Table from "@/components/basic/table";
import TextInput from "@/components/basic/text_input";
import TextArea from "@/components/basic/textarea";
import Toggle from "@/components/basic/toggle";
import { TableColumn } from "@/types/basic_components/table";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import {
  ExclamationTriangleIcon,
  HomeModernIcon,
  PlusIcon,
  TvIcon,
} from "@heroicons/react/20/solid";
import { useState } from "react";

export default function Test() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [page, setPage] = useState(1);
  const [tab, setTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const customButtons = [
    {
      label: "Button 1",
      onClick: () => {},
      hasVariantColor: true,
    },
    {
      label: "Button 2",
      onClick: () => {},
      hasVariantColor: false,
    },
    {
      label: "Button 3",
      onClick: () => {},
      hasVariantColor: false,
    },
  ];

  const tableColumns: TableColumn[] = [
    { title: "Name", sortable: true, defaultSort: "asc" },
    { title: "Dauer", sortable: true },
    { title: "Datum", sortable: true },
    { title: "Feedback", screenReaderOnly: true },
  ];

  const tableData: string[][] = [
    ["Anna", "45", "2024-01-12", "FB"],
    ["Ben", "120", "2023-11-03", "FB"],
    ["Clara", "30", "2025-02-20", "FB"],
    ["David", "75", "2022-07-15", "FB"],
    ["Emma", "200", "2024-06-01", "FB"],
    ["Felix", "15", "2023-03-22", "FB"],
    ["Greta", "90", "2025-01-10", "FB"],
    ["Hannah", "60", "2022-12-05", "FB"],
    ["Ivan", "10", "2024-09-17", "FB"],
    ["Julia", "300", "2023-08-30", "FB"],
    ["Kevin", "55", "2025-04-11", "FB"],
    ["Lena", "80", "2022-05-25", "FB"],
    ["Max", "25", "2024-02-14", "FB"],
    ["Nina", "110", "2023-10-09", "FB"],
    ["Oskar", "95", "2025-06-18", "FB"],
    ["Paul", "40", "2022-03-03", "FB"],
    ["Quinn", "70", "2024-11-27", "FB"],
    ["Rosa", "85", "2023-01-19", "FB"],
    ["Simon", "150", "2025-07-22", "FB"],
    ["Tina", "35", "2022-08-08", "FB"],
  ];

  const elements = [
    {
      title: "Hey 1",
      checked: true,
      disabled: false,
    },
    {
      title: "Hey 2",
      checked: true,
      disabled: false,
    },
    {
      title: "Hey 3",
      checked: false,
      disabled: false,
    },
    {
      title: "Hey 4",
      checked: true,
      disabled: true,
    },
  ];

  const tabs = [
    {
      name: "Seite ohne Icon",
    },
    {
      name: "Seite mit Icon",
      icon: HomeModernIcon,
    },
    {
      name: "Dritte Seite",
      icon: TvIcon,
    },
  ];

  const keineAuswahl = (
    <span className="text-nowrap">
      ------- keine Auswahl festgelegt -------
    </span>
  );

  const [selectedFruits, setSelectedFruits] = useState<number[]>([]);

  return (
    <>
      <div className="w-full flex justify-center py-20">
        <div className="w-3/4 flex flex-col gap-5">
          <h1 className="text-3xl">Component Showcase</h1>
          <hr />
          <div>
            <h2 className="text-xl">Dropdown:</h2>
            <br />
            <Dropdown
              title="Dropdown"
              values={[keineAuswahl, "Apfel", "Banane", "Mango"]}
              onSelect={console.log}
            />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Multi Select:</h2>
            <br />
            <MultiSelect
              values={["Apfel", "Banane", "Mango", "Orange"]}
              selected={selectedFruits}
              onSelect={setSelectedFruits}
            />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Table:</h2>
            <br />
            <Table
              title="Tabelle"
              data={tableData}
              columns={tableColumns}
              resultsPerPage={5}
              bottomTrailing={
                <Button isIconButton colorVariant={ColorVariant.DEFAULT}>
                  <PlusIcon className="size-6" />
                </Button>
              }
            />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Checkbox:</h2>
            <br />
            <Checkbox checked={checked} onChange={setChecked} />
            <br />
            <Checkbox checked onChange={() => {}} disabled />
            <br />
            <Checkbox checked showOnly />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Toggle:</h2>
            <br />
            <Toggle toggled={toggled} onChange={setToggled} />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Pagination:</h2>
            <br />
            <Pagination current={page} max={20} onChange={setPage} />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Modal:</h2>
            <br />
            <Button onClick={() => setOpen(true)}>Open modal</Button>
            <Modal
              open={open}
              setOpen={setOpen}
              title="This is a modal"
              icon={ExclamationTriangleIcon}
              colorVariant={ColorVariant.WARNING}
              customButtons={customButtons}
            >
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Deserunt, non. Dignissimos alias nulla eius dolore doloribus.
              Incidunt sit inventore mollitia reprehenderit! Repellendus maxime
              reiciendis quasi beatae temporibus quisquam, cum quae?
            </Modal>
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Tab bar:</h2>
            <br />
            <TabBar tabs={tabs} selectedTab={tab} onSelect={setTab}></TabBar>
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Button:</h2>
            <br />
            <Button
              onClick={() => alert("Button pressed!")}
              colorVariant={ColorVariant.DEFAULT}
            >
              Button
            </Button>
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Text input:</h2>
            <br />
            <TextInput title="Textfeld" />
            <br />
            <TextInput
              title="E-Mail"
              annotation="Keine valide E-Mail"
              highlight
              type={TextInputType.EMAIL}
            />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Textarea:</h2>
            <br />
            <TextArea title="Textarea" />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Checkbox list:</h2>
            <br />
            <CheckboxList
              title="Checkboxen"
              annotation="Yeah"
              onChange={console.log}
              elements={elements}
            />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Date picker:</h2>
            <br />
            <DatePicker selected={selectedDate} onSelect={setSelectedDate} />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Date input (with date picker):</h2>
            <br />
            <DateInput title="Datum"></DateInput>
          </div>
        </div>
      </div>
    </>
  );
}
