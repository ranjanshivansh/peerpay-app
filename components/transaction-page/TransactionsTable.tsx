import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const allTransactions = [
  {
    id: 1,
    type: "Received",
    user: "Sarah Miller",
    initials: "SM",
    amount: 250,
    status: "Completed",
    date: "Dec 12, 2025 2:30 PM",
  },
  {
    id: 2,
    type: "Sent",
    user: "John Davis",
    initials: "JD",
    amount: -75,
    status: "Completed",
    date: "Dec 11, 2025 4:15 PM",
  },
  {
    id: 3,
    type: "Received",
    user: "Emma Wilson",
    initials: "EW",
    amount: 180,
    status: "Completed",
    date: "Dec 10, 2025 1:20 PM",
  },
  {
    id: 4,
    type: "Sent",
    user: "Michael Brown",
    initials: "MB",
    amount: -120,
    status: "Pending",
    date: "Dec 9, 2025 11:45 AM",
  },
  {
    id: 5,
    type: "Received",
    user: "Lisa Anderson",
    initials: "LA",
    amount: 95,
    status: "Completed",
    date: "Dec 8, 2025 3:30 PM",
  },
  {
    id: 6,
    type: "Sent",
    user: "David Lee",
    initials: "DL",
    amount: -200,
    status: "Completed",
    date: "Dec 7, 2025 9:15 AM",
  },
  {
    id: 7,
    type: "Received",
    user: "Sophie Taylor",
    initials: "ST",
    amount: 450,
    status: "Completed",
    date: "Dec 6, 2025 5:50 PM",
  },
  {
    id: 8,
    type: "Sent",
    user: "James Wilson",
    initials: "JW",
    amount: -85,
    status: "Completed",
    date: "Dec 5, 2025 2:10 PM",
  },
];

export default function TransactionsTable() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>User</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {allTransactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>
                <Badge
                  variant={
                    transaction.type === "Received" ? "default" : "secondary"
                  }
                >
                  {transaction.type}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback
                      className={
                        transaction.type === "Received"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }
                    >
                      {transaction.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-gray-900">
                    {transaction.user}
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <span
                  className={`font-semibold ${
                    transaction.amount > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : ""}$
                  {Math.abs(transaction.amount)}
                </span>
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    transaction.status === "Completed" ? "default" : "outline"
                  }
                >
                  {transaction.status}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-600">{transaction.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
