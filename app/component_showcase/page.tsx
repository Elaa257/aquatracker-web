'use client'

import Button from "@/components/basic/button";
import Checkbox from "@/components/basic/checkbox";
import CheckboxList from "@/components/basic/checkbox_list";
import DateInput from "@/components/basic/date_input";
import DatePicker from "@/components/basic/datepicker";
import Dropdown from "@/components/basic/dropdown";
import Modal from "@/components/basic/modal";
import Pagination from "@/components/basic/pagination";
import Table from "@/components/basic/table";
import TextInput from "@/components/basic/text_input";
import Toggle from "@/components/basic/toggle";
import { TableColumn } from "@/types/basic_components/table";
import { TextInputType } from "@/types/basic_components/text_input";
import { ColorVariant } from "@/types/theme/color_variants";
import { ExclamationTriangleIcon, PlusIcon } from "@heroicons/react/20/solid";
import { useState } from "react";

export default function Test() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const customButtons = [
    {
      label: "Button 1",
      onClick: () => { },
      hasVariantColor: true,
    },
    {
      label: "Button 2",
      onClick: () => { },
      hasVariantColor: false,
    },
    {
      label: "Button 3",
      onClick: () => { },
      hasVariantColor: false,
    }
  ];

  /*return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-md bg-card px-2.5 py-1.5 text-sm font-semibold text-on-surface inset-ring inset-ring-white/5 hover:bg-card-alt"
      >
        Open dialog
      </button>
      <Modal open={open} setOpen={setOpen} title="sdf" icon={ExclamationTriangleIcon} colorVariant={ColorVariant.WARNING} customButtons={customButtons}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt, non. Dignissimos alias nulla eius dolore doloribus. Incidunt sit inventore mollitia reprehenderit! Repellendus maxime reiciendis quasi beatae temporibus quisquam, cum quae?
      </Modal>
    </>
  );*/

  /*return (
    <>
      <input type="date"></input>
      <div className="p-60">
        <Button>Hallo</Button>
        <br />
        <br />
        <Checkbox checked={checked} disabled={true} onChange={setChecked} colorVariant={ColorVariant.SUCCESS}></Checkbox>
        <br />
        <br />
        <Dropdown title="Dropdown" values={["Apfel", "Banane", "Mango"]} onSelect={console.log}></Dropdown>
        <br />
        <br />
        <button
          onClick={() => setOpen(true)}
          className="rounded-md bg-card px-2.5 py-1.5 text-sm font-semibold text-on-surface inset-ring inset-ring-white/5 hover:bg-card-alt"
        >
          Open dialog
        </button>
        <Modal open={open} setOpen={setOpen} title="Das ist ein Test" icon={ExclamationTriangleIcon} colorVariant={ColorVariant.DEFAULT} customButtons={customButtons}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt, non. Dignissimos alias nulla eius dolore doloribus. Incidunt sit inventore mollitia reprehenderit! Repellendus maxime reiciendis quasi beatae temporibus quisquam, cum quae?
        </Modal>
        <br />
        <br />
        <Toggle toggled={checked} disabled={false} onChange={setChecked} colorVariant={ColorVariant.DEFAULT}></Toggle>
      </div>
    </>
  )*/

  const tableColumns: TableColumn[] = [{ title: "Name" }, { title: "Dauer" }, { title: "Datum" }, { title: "Feedback", screenReaderOnly: true }];

  const tableData: string[][] = [
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
    ["Wert", "123", "abc", "def"],
  ]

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
  ]

  return (
    <>
      <div className="w-full flex justify-center py-20">
        <div className="w-3/4 flex flex-col gap-5">
          <h1 className="text-3xl">Component Showcase</h1>
          <hr />
          <div>
            <h2 className="text-xl">Dropdown:</h2>
            <br />
            <Dropdown title="Dropdown" values={["Apfel", "Banane", "Mango"]} onSelect={console.log} />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Table:</h2>
            <br />
            <Table title="Tabelle" data={tableData} columns={tableColumns} resultsPerPage={5} bottomTrailing={
              <Button isIconButton colorVariant={ColorVariant.DEFAULT}><PlusIcon className="size-6" /></Button>
            } />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Checkbox:</h2>
            <br />
            <Checkbox checked={checked} onChange={setChecked} />
            <br />
            <Checkbox checked onChange={() => { }} disabled />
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
            <Button onClick={() => setOpen(true)}>
              Open modal
            </Button>
            <Modal open={open} setOpen={setOpen} title="This is a modal" icon={ExclamationTriangleIcon} colorVariant={ColorVariant.WARNING} customButtons={customButtons}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt, non. Dignissimos alias nulla eius dolore doloribus. Incidunt sit inventore mollitia reprehenderit! Repellendus maxime reiciendis quasi beatae temporibus quisquam, cum quae?
            </Modal>
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Button:</h2>
            <br />
            <Button onClick={() => alert("Button pressed!")} colorVariant={ColorVariant.DEFAULT}>
              Button
            </Button>
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Text input:</h2>
            <br />
            <TextInput title="Textfeld" />
            <br />
            <TextInput title="E-Mail" annotation="Keine valide E-Mail" highlight type={TextInputType.EMAIL} />
          </div>
          <hr />
          <div>
            <h2 className="text-xl">Checkbox list:</h2>
            <br />
            <CheckboxList title="Checkboxen" annotation="Yeah" onChange={console.log} elements={elements} />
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
  )
}
