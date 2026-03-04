import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./App.css";

export const QrCode = () => {
  const [url, setUrl] = useState("");
  const [size, setSize] = useState(200);
  const [img, setImg] = useState(false);

  const Generate = () => {
    if (url === "") return alert("Enter URL");
    setImg(true);
  };

  const download = () => {
    const canvas = document.getElementById("qr");
    if (!canvas) return;

    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "qrcode.png";
    link.click();
  };

  const cancel = () => {
    setImg(false);
    setUrl("");
    setSize(200);
  };

  const back = () => {
    setImg(false);
    setUrl("");
    setSize(200);
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
      <div className="w-full max-w-md backdrop-blur-xl bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-8 flex flex-col items-center text-white transition-all duration-500">

        {img ? (
          <h1 className="text-2xl md:text-3xl font-bold mb-6 animate-bounce">
            QR Code Generated
          </h1>
        ) : (
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center animate-pulse">
            Welcome to QR Code Generator
          </h1>
        )}

        {!img && (
          <>
            <label className="mb-2 text-lg">Enter URL</label>

            <input
              type="text"
              placeholder="Enter URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/70 text-white outline-none mb-4 focus:ring-2 focus:ring-white transition"
            />
            <label className="mb-2 text-lg">Enter Size</label>
            <input
              type="number"
              placeholder="Enter Size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/30 placeholder-white/70 text-white outline-none mb-4 focus:ring-2 focus:ring-white transition"
            />

            <button
              onClick={Generate}
              className="w-full bg-white text-purple-700 font-semibold py-3 rounded-xl hover:scale-105 hover:bg-gray-100 transition duration-300 shadow-lg"
            >
              Generate
            </button>
          </>
        )}

        {img && (
          <>
            <div className="mb-6">
              <QRCodeCanvas
                id="qr"
                value={url}
                size={Number(size)}
                className="rounded-xl shadow-lg"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4 w-full">
              <button
                onClick={download}
                className="flex-1 bg-green-500 hover:bg-green-600 py-2 rounded-xl transition"
              >
                Download
              </button>

              <button
                onClick={cancel}
                className="flex-1 bg-red-500 hover:bg-red-600 py-2 rounded-xl transition"
              >
                Cancel
              </button>

              <button
                onClick={back}
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 py-2 rounded-xl transition"
              >
                Back
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};