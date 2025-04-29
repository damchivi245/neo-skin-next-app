import { Order } from "@/app/types/dataType";

type OrderTableProps = {
  data: Order[];
  columns: {
    label: string;
    render: (order: Order) => React.ReactNode;
  }[];
};

export const OrderTable = ({ data, columns }: OrderTableProps) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center rounded-lg text-gray-500">
        No orders found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto overflow-y-auto h-56 rounded-lg font-thin text-xs">
      <table className="min-w-full text-sm text-left border border-emerald-500">
        <thead className="bg-emerald-500 text-black">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="py-2 px-4 border border-emerald-400 whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((order) => (
            <tr key={order.id} className="odd:bg-white even:bg-gray-50">
              {columns.map((col, idx) => (
                <td
                  key={idx}
                  className="py-2 px-4 border border-emerald-500 whitespace-nowrap"
                >
                  {col.render(order)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
