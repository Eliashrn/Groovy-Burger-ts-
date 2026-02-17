import { AiOutlinePlus } from "react-icons/ai";
import { MdModeEditOutline } from "react-icons/md";
import EditForm from "./AdminPanel/EditForm/EditForm";
import HintMessage from "./AdminPanel/EditForm/HintMessage";
import AddForm from "./AdminPanel/AddForm/AddForm";
import { AdminTabValue, TabType } from "../../../../../../types/Tabs";

export const getTabsConfig = (hasAlreadyBeenClicked?: boolean): TabType[] => [
  {
    index: AdminTabValue.ADD,
    label: "Ajouter un produit",
    Icon: <AiOutlinePlus />,
    Content: <AddForm />,
  },
  {
    index: AdminTabValue.Edit,
    label: "Modifier un produit",
    Icon: <MdModeEditOutline />,
    Content: hasAlreadyBeenClicked ? <EditForm /> : <HintMessage />,
  },
];

export const getTabSelected = (
  tabs: TabType[],
  currentTabSelected: AdminTabValue,
) => {
  return tabs.find((tab) => tab.index === currentTabSelected);
};
