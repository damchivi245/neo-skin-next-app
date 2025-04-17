// hooks/useAutoSyncCart.ts
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { userService } from "@/app/lib/services/user.service";

export const useAutoSyncCart = () => {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return; // Tránh chạy khi đang loading session

    // Nếu người dùng chưa login (không có session)
    if (!session) {
      // Chắc chắn rằng cart đang được lưu trong localStorage
      const localCartRaw = localStorage.getItem("cart");
      if (localCartRaw) {
        const localCartItems = JSON.parse(localCartRaw);
        // Bạn có thể làm gì đó ở đây để kiểm tra cart và hiển thị trên UI
        console.log("Local cart items:", localCartItems);
      }
    }

    // Nếu người dùng đã login
    if (session?.user) {
      const syncCart = async () => {
        try {
          // Gọi hàm syncCartAfterLogin để đồng bộ cart
          await userService.syncCartAfterLogin(session.user.id);
        } catch (error) {
          console.error("Error syncing cart:", error);
        }
      };

      syncCart(); // Đồng bộ cart từ localStorage vào DB
    }
  }, [session, status]); // Hook sẽ chạy lại khi session thay đổi
};
