"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

export default function CustomBreadcrumbs() {
  const pathname = usePathname();
  const pathnames = pathname.split("/").filter((x) => x);

  return (
    <Stack spacing={2}>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        <Link href="/" passHref legacyBehavior>
          <Typography className="cursor-pointer" color="inherit">
            Home
          </Typography>
        </Link>

        {pathnames.map((value, index) => {
          const href = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return isLast ? (
            <Typography
              className="cursor-pointer"
              key={href}
              color="text.primary"
            >
              {decodeURIComponent(value)}
            </Typography>
          ) : (
            <Link href={href} key={href} passHref legacyBehavior>
              <Typography className="cursor-pointer" color="inherit">
                {decodeURIComponent(value)}
              </Typography>
            </Link>
          );
        })}
      </Breadcrumbs>
    </Stack>
  );
}
