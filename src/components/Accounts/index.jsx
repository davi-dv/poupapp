import { Button } from "../Button";
import { IconCurrency } from "../Icons";
import { AccountItem } from "../AccountItem";
import styles from "./accounts.module.css";

export const Accounts = () => {
  const data = [
    {
      bank: "Any bank",
      balance: -20,
    },
    {
      bank: "Any bank",
      balance: 39.9,
    },
    {
      bank: "Any bank",
      balance: 62.5,
    },
  ];

  return (
    <>
      <ul className={styles.list}>
        {data.map((dataItem, index) => {
          return (
            <li key={index}>
              <AccountItem item={dataItem} />
            </li>
          );
        })}
      </ul>
      <div className={styles.actions}>
        <Button>
          <IconCurrency />
          Adicionar Conta
        </Button>
      </div>
    </>
  );
};
