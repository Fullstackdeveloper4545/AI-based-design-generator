import React, { useEffect, useRef } from "react";

type Message = {
  type: "bot" | "user";
  text: string;
};

interface MessageContainerProps {
  isChatOpen: boolean;
  messages: Message[];
  loading: boolean;
  closeChat: () => void;
}

interface ChatInputBoxProps {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  isChatOpen: boolean;
  handleSend: () => void;
  closeChat: () => void;
}

export function ChatMessageContainer({
  isChatOpen,
  messages,
  loading,
  closeChat,
}: MessageContainerProps) {
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <>
      {isChatOpen && (
        <div
          className="w-full max-w-lg h-full bg-[#212121] flex flex-col space-y-3 p-2 overflow-hidden transition-transform relative mt-auto rounded-lg shadow-md max-h-[35.7rem]"
          ref={chatContainerRef}
        >
          <button
            onClick={closeChat}
            className="absolute right-0 top-0 rounded-full flex items-center justify-center border border-gray-300 hover:border-white bg-[#212121]"
            aria-label="Close chat"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-gray-300 hover:text-white" // Improved styling
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7" // Down arrow path
              />
            </svg>
          </button>
          <div
            className="flex-1 overflow-y-auto mt-4"
            ref={messagesContainerRef}
          >
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${
                  message.type === "bot" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`px-4 py-2 max-w-md rounded-lg shadow-md ${
                    message.type === "bot"
                      ? "bg-[rgba(100,100,100,0.38)] text-white"
                      : "bg-[rgba(100,100,100,0.38)] text-white"
                  }`}
                  style={{
                    borderRadius:
                      message.type === "user"
                        ? "16px 16px 0px 16px"
                        : "16px 16px 16px 0px",
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="px-4 py-2 max-w-md rounded-lg shadow-md bg-white text-gray-800">
                  ...typing
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function ChatInputBox({
  setInput,
  input,
  isChatOpen,
  handleSend,
}: ChatInputBoxProps) {
  return (
    <div
      className={`relative w-full max-w-lg mb-2 ${
        isChatOpen ? "mt-0" : "mt-auto"
      }`}
    >
      <input
        type="text"
        className="w-full px-4 py-2 rounded-full bg-[rgba(100,100,100,0.38)] text-white placeholder-gray-400"
        placeholder="Describe me your app"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-label="Chat input"
        style={{
          height: "45px",
          fontWeight: "300",
        }}
      />

      <button
        onClick={handleSend}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full flex items-center justify-center border border-gray-300"
        aria-label="Send message"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
          viewBox="0 0 20 20"
          fill="none"
          stroke="#777777"
          strokeWidth="2"
        >
          <path d="M5 10h10M10 5l5 5-5 5" />
        </svg>
      </button>
    </div>
  );
}
