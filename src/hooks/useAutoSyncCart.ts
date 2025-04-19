// hooks/useAutoSyncCart.ts
import { useEffect } from "react";
import { userService } from "@/app/lib/services/user.service";
import { useUserStore } from "@/store/userStore";

export const useAutoSyncCart = () => {
  const { session, loading } = useUserStore();

  useEffect(() => {
    if (loading) return; // Tránh chạy khi đang loading session

    // Nếu người dùng chưa login (không có session)
    if (!session) {
      // Chắc chắn rằng cart đang được lưu trong localStorage
      const localCartRaw = localStorage.getItem("cart-storage");
      if (localCartRaw) {
        const localCartItems = JSON.parse(localCartRaw);
        // Bạn có thể làm gì đó ở đây để kiểm tra cart và hiển thị trên UI
        console.log("Local cart items:", localCartItems);
      }
    }

    // Nếu người dùng đã login
    if (session) {
      const syncCart = async () => {
        try {
          // Gọi hàm syncCartAfterLogin để đồng bộ cart
          await userService.syncCartAfterLogin(session.id);
        } catch (error) {
          console.error("Error syncing cart:", error);
        }
      };

      syncCart(); // Đồng bộ cart từ localStorage vào DB
    }
  }, [session, loading]); // Hook sẽ chạy lại khi session thay đổi
};
