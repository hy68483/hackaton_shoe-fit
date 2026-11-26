import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteCurrentUser } from "../../api/auth";
import { clearUserLocalData, getDisplayUserName, getProfileInitials } from "../auth/utils";
import { AUTH_ACCESS_TOKEN_KEY, SIGNUP_NAME_KEY } from "../shared/storage";

export function AccountPage() {
  const navigate = useNavigate();
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const profileName =
    localStorage.getItem(SIGNUP_NAME_KEY)?.trim() || getDisplayUserName();
  const initials = getProfileInitials(profileName);
  async function handleAccountMenu(item: string) {
    if (item === "로그아웃") {
      clearUserLocalData();
      navigate("/");
      return;
    }

    if (item !== "회원탈퇴") {
      return;
    }

    const confirmed = window.confirm("회원탈퇴 후 계정 정보를 복구할 수 없습니다. 탈퇴할까요?");
    if (!confirmed) {
      return;
    }

    const accessToken = localStorage.getItem(AUTH_ACCESS_TOKEN_KEY);
    if (!accessToken) return;

    try {
      setIsDeleting(true);
      setDeleteError("");
      await deleteCurrentUser(accessToken);
      clearUserLocalData();
      navigate("/");
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "회원탈퇴에 실패했습니다.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <section className="bg-[#FBFAFF] px-5 pb-5 pt-1">
      <header className="relative flex h-12 items-center justify-center">
        <Link
          to="/home"
          className="absolute left-0 flex h-9 w-9 items-center justify-start"
          aria-label="뒤로가기"
        >
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-[13px] font-black">마이페이지</h1>
      </header>

      <div className="mt-2 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c8c0ff] text-[18px] font-black text-white">
          {initials}
        </div>
        <p className="text-[18px] font-black">{profileName} 님</p>
      </div>

      <Link
        to="/account/foot-profile"
        className="mt-4 flex h-[54px] w-full items-center justify-center rounded-[14px] bg-[#4640DE] text-[13px] font-black text-white"
      >
        발 프로필 조회
      </Link>

      <div className="mt-5 overflow-hidden rounded-[12px] border border-[#eceaf5] bg-white">
        <button
          type="button"
          onClick={() => void handleAccountMenu("로그아웃")}
          className="flex h-11 w-full items-center px-4 text-left text-[12px] font-bold text-[#3c3945]"
        >
          로그아웃
        </button>
        <button
          type="button"
          disabled={isDeleting}
          onClick={() => void handleAccountMenu("회원탈퇴")}
          className="flex h-11 w-full items-center border-t border-[#f0eef7] px-4 text-left text-[12px] font-bold text-[#ff5664] disabled:opacity-60"
        >
          {isDeleting ? "탈퇴 처리 중..." : "회원탈퇴"}
        </button>
      </div>
      {deleteError && (
        <p className="mt-3 text-center text-[11px] font-bold text-[#ff5664]">
          {deleteError}
        </p>
      )}
    </section>
  );
}
