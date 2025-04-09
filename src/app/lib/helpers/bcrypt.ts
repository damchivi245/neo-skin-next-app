import bcrypt from "bcryptjs";

// Mã hóa mật khẩu
export async function hashPassword(password: string) {
  // Thực hiện mã hóa mật khẩu, số lượng vòng lặp (salt rounds) là 10
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
}

// So sánh mật khẩu người dùng nhập và mật khẩu trong cơ sở dữ liệu
export async function comparePassword(
  plainPassword: string,
  hashedPassword: string
) {
  const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
  return isMatch;
}
