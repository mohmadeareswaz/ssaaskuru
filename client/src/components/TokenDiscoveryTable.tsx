import { useState } from "react";
import { Token, TimeInterval, TokenType } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, TrendingUp } from "lucide-react";

interface TokenDiscoveryTableProps {
  tokens: Token[];
  onQuickBuy?: (tokenId: string) => void;
}

export function TokenDiscoveryTable({ tokens, onQuickBuy }: TokenDiscoveryTableProps) {
  const [tokenType, setTokenType] = useState<TokenType>("trending");
  const [timeInterval, setTimeInterval] = useState<TimeInterval>("5m");

  const formatNumber = (num: number | null | undefined): string => {
    if (num === null || num === undefined || num === 0) return "--";
    
    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPrice = (price: number): string => {
    if (price === 0) return "$0";
    if (price >= 1) return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    const priceStr = price.toString();
    const match = priceStr.match(/^0\.0+/);
    if (match) {
      const zeros = match[0].length - 2;
      const significantDigits = priceStr.slice(match[0].length, match[0].length + 5);
      return `$0.0₃${zeros}${significantDigits}`.replace('₃0', '').replace('₃', `₀${zeros}`);
    }
    return `$${price.toFixed(6)}`;
  };

  return (
    <div className="mx-auto w-full max-w-7xl p-6 md:p-8">
      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {/* Token Type Tabs */}
        <div className="flex items-center gap-2 rounded-xl bg-muted p-1">
          <button
            onClick={() => setTokenType("trending")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tokenType === "trending"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="button-filter-trending"
          >
            <TrendingUp className="mr-2 inline-block h-4 w-4" />
            Trending
          </button>
          <button
            onClick={() => setTokenType("new")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tokenType === "new"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="button-filter-new"
          >
            New
          </button>
        </div>

        {/* Time Interval Filters */}
        <div className="flex items-center gap-2">
          {(["5m", "1h", "6h", "24h"] as TimeInterval[]).map((interval) => (
            <button
              key={interval}
              onClick={() => setTimeInterval(interval)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                timeInterval === interval
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover-elevate"
              }`}
              data-testid={`button-interval-${interval}`}
            >
              {interval}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="h-12 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Token
              </th>
              <th className="hidden h-12 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground md:table-cell">
                Age
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Price
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Change
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground lg:table-cell">
                Market Cap
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground xl:table-cell">
                Volume
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground xl:table-cell">
                Liquidity
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                
              </th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token, index) => (
              <tr
                key={token.id}
                className="border-b transition-colors hover-elevate"
                data-testid={`row-token-${token.symbol}`}
              >
                {/* Token Info */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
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
                      <div className="hidden text-sm text-muted-foreground sm:block">
                        {token.name}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Age */}
                <td className="hidden px-4 py-3 md:table-cell">
                  <span className="text-sm text-muted-foreground">{token.age}</span>
                </td>

                {/* Price */}
                <td className="px-4 py-3 text-right">
                  <span className="font-mono font-medium">{formatPrice(token.price)}</span>
                </td>

                {/* Change */}
                <td className="px-4 py-3 text-right">
                  <span
                    className={`font-mono font-semibold ${
                      token.priceChange24h >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {token.priceChange24h >= 0 ? "+" : ""}
                    {token.priceChange24h.toFixed(2)}%
                  </span>
                </td>

                {/* Market Cap */}
                <td className="hidden px-4 py-3 text-right lg:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.marketCap)}</span>
                </td>

                {/* Volume */}
                <td className="hidden px-4 py-3 text-right xl:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.volume24h)}</span>
                </td>

                {/* Liquidity */}
                <td className="hidden px-4 py-3 text-right xl:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.liquidity)}</span>
                </td>

                {/* Buy Button */}
                <td className="px-4 py-3 text-right">
                  <Button
                    size="sm"
                    onClick={() => onQuickBuy?.(token.id)}
                    className="gap-1"
                    data-testid={`button-buy-${token.symbol}`}
                  >
                    Buy
                    <ArrowUpRight className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tokens.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">
          No tokens found
        </div>
      )}
    </div>
  );
}
