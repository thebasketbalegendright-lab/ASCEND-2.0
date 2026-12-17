import { Card, CardContent } from '../ui/card';
import { Wallet, ArrowUpRight, ArrowDownRight, Plus } from 'lucide-react';
import { Button } from '../ui/button';

export function WalletBalance() {
  const transactions = [
    { type: 'credit', amount: 500, description: 'Performance Bonus - Game #34', date: '2 days ago' },
    { type: 'debit', amount: 150, description: 'Training Equipment', date: '5 days ago' },
    { type: 'credit', amount: 1200, description: 'Monthly Salary', date: '1 week ago' },
  ];

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Balance Display */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold">Smart Wallet</h3>
            </div>
            
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
              <p className="text-4xl font-bold text-gradient">$8,450.00</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button className="gradient-primary">
                <Plus className="w-4 h-4 mr-2" />
                Add Funds
              </Button>
              <Button variant="outline">
                Withdraw
              </Button>
            </div>
          </div>

          {/* Recent Transactions */}
          <div>
            <h4 className="font-semibold mb-4">Recent Transactions</h4>
            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        transaction.type === 'credit'
                          ? 'bg-green-500/10 text-green-600'
                          : 'bg-red-500/10 text-red-600'
                      }`}
                    >
                      {transaction.type === 'credit' ? (
                        <ArrowDownRight className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{transaction.description}</p>
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <span
                    className={`font-semibold ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'credit' ? '+' : '-'}${transaction.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
