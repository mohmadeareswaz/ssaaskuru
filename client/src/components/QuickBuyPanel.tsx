import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Token } from "@shared/schema";

interface QuickBuyPanelProps {
  token: Token | null;
  onClose: () => void;
  onBuy: (tokenId: string, amount: number) => void;
  payToken: Token | null;
}

export function QuickBuyPanel({ token, onClose, onBuy, payToken }: QuickBuyPanelProps) {
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (token) {
      setAmount("100");
    }
  }, [token]);

  if (!token || !payToken) return null;

  const receiveAmount = payToken && amount 
    ? (parseFloat(amount) * payToken.price / token.price).toFixed(6)
    : "0";

  const handleBuy = () => {
    if (amount && parseFloat(amount) > 0) {
      onBuy(token.id, parseFloat(amount));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-0">
      <div className="fixed bottom-0 left-0 right-0 md:bottom-auto md:right-8 md:top-24 md:left-auto md:w-80">
        <Card className="rounded-t-2xl md:rounded-2xl p-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Quick Buy</h3>
            <button
              onClick={onClose}
              className="rounded-lg p-1 hover-elevate active-elevate-2"
              data-testid="button-close-quick-buy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Token Info */}
          <div className="mb-4 flex items-center gap-3 rounded-lg bg-muted p-3">
            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20">
              {token.logoUrl ? (
                <img
                  src={token.logoUrl}
                  alt={token.symbol}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-bold text-primary">
                  {token.symbol.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <div className="font-bold">{token.symbol}</div>
              <div className="text-sm text-muted-foreground">{token.name}</div>
            </div>
          </div>

          {/* You Pay */}
          <div className="mb-3 space-y-2">
            <div className="text-sm font-medium text-muted-foreground">You pay</div>
            <div className="rounded-xl bg-muted p-3">
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  className="flex-1 bg-transparent text-2xl font-mono font-medium outline-none"
                  data-testid="input-quick-buy-amount"
                />
                <span className="font-semibold">{payToken.symbol}</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                ${amount ? (parseFloat(amount) * payToken.price).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "0"}
              </div>
            </div>
          </div>

          {/* You Receive */}
          <div className="mb-4 space-y-2">
            <div className="text-sm font-medium text-muted-foreground">You receive</div>
            <div className="rounded-xl bg-muted p-3">
              <div className="flex items-center justify-between">
                <div className="flex-1 text-2xl font-mono font-medium">
                  {receiveAmount}
                </div>
                <span className="font-semibold">{token.symbol}</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                ${receiveAmount ? (parseFloat(receiveAmount) * token.price).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "0"}
              </div>
            </div>
          </div>

          {/* Buy Button */}
          <Button
            onClick={handleBuy}
            disabled={!amount || parseFloat(amount) <= 0}
            className="h-11 w-full rounded-xl text-base font-semibold"
            data-testid="button-execute-quick-buy"
          >
            Buy {token.symbol}
          </Button>
        </Card>
      </div>
    </div>
  );
}
