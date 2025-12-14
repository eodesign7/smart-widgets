import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Wallet } from "@/types";

type WalletBalanceProps = {
  wallet: Wallet;
  onRecharge: () => void;
};

export function WalletBalance({ wallet, onRecharge }: WalletBalanceProps) {
  const recentTransactions = wallet.transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Wallet</CardTitle>
          <CardDescription>
            Váš aktuálny kredit a história transakcií
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border bg-muted p-6">
            <div className="text-sm text-muted-foreground">Aktuálny kredit</div>
            <div className="mt-2 text-4xl font-bold">
              {formatCurrency(wallet.balance)}
            </div>
          </div>
          <Button onClick={onRecharge} className="w-full">
            Dobit kredit
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Posledné transakcie</CardTitle>
        </CardHeader>
        <CardContent>
          {recentTransactions.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              Žiadne transakcie
            </p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between border-b pb-3 last:border-0"
                >
                  <div>
                    <div className="font-medium">{transaction.description}</div>
                    <div className="text-xs text-muted-foreground">
                      {formatDateTime(transaction.createdAt)}
                    </div>
                  </div>
                  <div
                    className={`font-bold ${
                      transaction.type === "credit"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {transaction.type === "credit" ? "+" : "-"}
                    {formatCurrency(transaction.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
