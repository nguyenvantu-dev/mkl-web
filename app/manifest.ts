import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Minh Khai Logistic",
    short_name: "MKL Express",
    description:
      "Dẫn đầu về giải pháp logistics toàn diện cho doanh nghiệp. Vận tải, Chuyển phát nhanh, Thương mại điện tử.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00ADEF",
    lang: "vi-VN",
    icons: [
      {
        src: "/logo/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
