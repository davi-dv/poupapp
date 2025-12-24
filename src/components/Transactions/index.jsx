import { Button } from "../Button";
import { IconCurrency } from "../Icons";
import { TransactionItem } from "../TransactionItem";
import styles from "./transactions.module.css";

export const Transactions = () => {
  const data = [
    {
      description: "Compra no supermercado",
      value: -20,
      date: "2025-12-18T14:30:00-03:00",
    },
    {
      description: "Assinatura de streaming",
      value: 39.9,
      date: "2025-12-15T09:00:00-03:00",
    },
    {
      description: "Almoço em restaurante",
      value: 62.5,
      date: "2025-12-12T12:15:00-03:00",
    },
    {
      description: "Pagamento de internet",
      value: 119.99,
      date: "2025-12-10T18:45:00-03:00",
    },
  ];

  return (
    <>
      <ul className={styles.list}>
        {data.map((transactionItem, index) => {
          return (
            <li key={index}>
              <TransactionItem item={transactionItem} />
            </li>
          );
        })}
      </ul>
      <div className={styles.actions}>
        <Button>
          <IconCurrency />
          Adicionar transação
        </Button>
      </div>
    </>
  );
};
