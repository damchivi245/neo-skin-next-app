import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
  Button,
} from "@mui/material";

const addresses = [
  {
    fullName: "Chí Vĩ",
    phone: "0937054228",
    postalCode: "700000",
    street: "325/8 kênh Tân Hóa",
    state: "Tân Phú",
    city: "Ho Chi Minh",
    country: "Switzerland",
  },
  {
    fullName: "Nguyễn Văn A",
    phone: "0901234567",
    postalCode: "123456",
    street: "12 Lê Lợi",
    state: "Quận 1",
    city: "Ho Chi Minh",
    country: "Vietnam",
  },
];

export default function AddressList() {
  return (
    <div className="space-y-4">
      {addresses.map((address, index) => (
        <div key={index} className="space-y-2 text-sm">
          <TableContainer component={Paper}>
            <Typography variant="h6" sx={{ p: 2 }}>
              Shipping Information #{index + 1}
            </Typography>
            <Table size="small">
              <TableBody
                sx={{
                  "& td": {
                    fontSize: "0.875rem",
                    paddingY: 0.5,
                  },
                }}
              >
                <TableRow>
                  <TableCell>Full Name</TableCell>
                  <TableCell>{address.fullName}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Phone</TableCell>
                  <TableCell>{address.phone}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Address</TableCell>
                  <TableCell>{address.street}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>State</TableCell>
                  <TableCell>{address.state}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Postal/Zip Code</TableCell>
                  <TableCell>{address.postalCode}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>City</TableCell>
                  <TableCell>{address.city}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Country</TableCell>
                  <TableCell>{address.country}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <div className="flex items-center justify-between gap-3">
            <Button variant="contained" color="primary">
              Edit Address
            </Button>
            <Button variant="contained" color="error">
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
