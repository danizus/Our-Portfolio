import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 36,
          backgroundColor: "#050505",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            width: 32,
            height: 92,
            borderRadius: 8,
            backgroundColor: "#FFFFFF",
          }}
        />
        <div
          style={{
            width: 32,
            height: 92,
            borderRadius: 8,
            border: "6px solid #A1A1AA",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
