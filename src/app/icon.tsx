import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 999,
          backgroundColor: "#050505",
          border: "1px solid rgba(255,255,255,0.28)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
        }}
      >
        <div
          style={{
            width: 5,
            height: 15,
            borderRadius: 1,
            backgroundColor: "#FFFFFF",
          }}
        />
        <div
          style={{
            width: 5,
            height: 15,
            borderRadius: 1,
            border: "1.2px solid #A1A1AA",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
