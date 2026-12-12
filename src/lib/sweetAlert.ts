import Swal from "sweetalert2";
import { Messages } from "./config";

const BRAND = {
  confirmButtonColor: "#0b0b0b",
  iconColor: "#c6ff00",
};

export const sweetErrorHandling = async (err: any) => {
  // axios xatosi bo'lsa backend'dagi xabarni, bo'lmasa oddiy xabarni ko'rsatamiz
  const error = err.response?.data ?? err;
  const message = error?.message ?? Messages.error1;
  await Swal.fire({
    icon: "error",
    text: message,
    showConfirmButton: false,
  });
};

export const sweetTopSuccessAlert = async (msg: string, duration: number = 2000) => {
  await Swal.fire({
    position: "center",
    icon: "success",
    title: msg,
    showConfirmButton: false,
    timer: duration,
    iconColor: BRAND.iconColor,
  });
};

export const sweetTopSmallSuccessAlert = async (msg: string, duration: number = 2000) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  });

  Toast.fire({
    icon: "success",
    title: msg,
    iconColor: BRAND.iconColor,
  }).then();
};

export const sweetFailureProvider = (msg: string, show_button: boolean = false) => {
  Swal.fire({
    icon: "error",
    title: msg,
    showConfirmButton: show_button,
    confirmButtonText: "OK",
    confirmButtonColor: BRAND.confirmButtonColor,
  }).then();
};
