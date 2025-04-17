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
    <div className=" pt-2 items-center text-[8px] font-oxygen">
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
            const label = decodeURIComponent(value)
              .replace(/-/g, " ")
              .replace(/^\w/, (c) => c.toUpperCase());

            return isLast ? (
              <span key={href} className="capitalize  font-oxygen">
                <Typography className="cursor-pointer" color="primary">
                  {label}
                </Typography>
              </span>
            ) : (
              <Link href={href} key={href} passHref legacyBehavior>
                <Typography className="cursor-pointer" color="inherit">
                  {label}
                </Typography>
              </Link>
            );
          })}
        </Breadcrumbs>
      </Stack>
    </div>
  );
}
