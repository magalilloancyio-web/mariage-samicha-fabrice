"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

import { WEDDING } from "@/lib/config";

/** Always the public address, so cards printed from any computer point to the real site. */
export function siteUrl() {
  return WEDDING.siteUrl;
}

/** QR code pointing to the site home page, in the wedding colours. */
export function QrCode({ className = "", dark = "#5a3518", light = "#00000000" }: { className?: string; dark?: string; light?: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    QRCode.toString(siteUrl(), { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark, light } }).then(setSvg);
  }, [dark, light]);
  return <div className={className} role="img" aria-label="QR code vers le site photos" dangerouslySetInnerHTML={{ __html: svg }} />;
}
