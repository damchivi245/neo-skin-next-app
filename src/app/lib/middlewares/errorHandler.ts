// lib/middlewares/errorHandler.ts
import { ZodError } from "zod";
import { NextResponse } from "next/server";

export function errorHandler(
  error: unknown,
  message = "Internal Server Error"
) {
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        message: "Invalid Data",
        errors: error.errors.map((e) => ({
          path: e.path.join("."),
          message: e.message,
        })),
      },
      { status: 422 } // Unprocessable Entity
    );
  }

  const err = error as Error;

  return NextResponse.json(
    {
      message,
      error: err.message,
    },
    { status: 500 }
  );
}
