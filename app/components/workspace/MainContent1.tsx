"use client";

import Image from "next/image";
import { useState } from "react";
import Templates from "../Templates/Templates";
import { ChatInputBox, ChatMessageContainer } from "./Chat";
import ScreenTree from "./ScreenTree";

type Message = {
	type: "user" | "bot";
	text: string;
};

interface MainContentProps {
	isTemplatesModalOpen: boolean;
	setIsTemplatesModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
	isAppModalOpen: boolean;
	setIsAppModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MainContent({
	isTemplatesModalOpen,
	// setIsTemplatesModalOpen,
	isAppModalOpen,
}: MainContentProps) {
	const [messages, setMessages] = useState<Message[]>([]);
	const [input, setInput] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(false);
	const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
	const [currentScreenTreeState, setCurrentScreenTreeState] = useState<
		"welcome" | "loading" | "generating" | "screenTree"
	>("welcome");

	// const handleGenerateTemplate = () => {
	// 	setIsTemplatesModalOpen(false);
	// 	setCurrentScreenTreeState("loading");

	// 	setTimeout(() => {
	// 		setCurrentScreenTreeState("generating");
	// 		setTimeout(() => {
	// 			setCurrentScreenTreeState("screenTree");
	// 		}, 2000);
	// 	}, 2000);
	// };

	const closeChat = (): void => {
		setIsChatOpen(false);
	};

	// const openChat = (): void => {
	//   setIsChatOpen(true);
	// };

	const handleSend = (): void => {
		setIsChatOpen(true);
		if (input.trim()) {
			setMessages((prevMessages) => [...prevMessages, { type: "user", text: input }]);
			setInput("");
			setLoading(true);
			setTimeout(() => {
				generateBotResponse(input);
			}, 1000);
		}
	};

	const generateBotResponse = (userInput: string): void => {
		let response = "I didn't quite catch that, could you elaborate?";
		if (userInput.toLowerCase().includes("fitness")) {
			response =
				"That sounds like a great project! Are you focusing on nutrition, exercises, or something else?";
		} else if (userInput.toLowerCase().includes("app")) {
			response = "Interesting! What features are you thinking about for your software?";
		}
		setMessages((prevMessages) => [...prevMessages, { type: "bot", text: response }]);
		setLoading(false);
	};

	return (
    <main className="flex flex-col h-screen bg-[rgb(26,26,26)] text-gray-300 relative">
      {/* {isTemplatesModalOpen && <Templates />} */}

      {isAppModalOpen && (
        <div className=" bg-[#3C3C3C] absolute top-[-15px] left-[8.5rem] flex flex-col items-start p-2 gap-2 z-10">
          <div className="flex w-full hover:cursor-pointer hover:bg-[#6E6E6E] p-1 rounded-lg">
            <span className="opacity-50 rounded">Mobile </span>
            {/* <span className="bg-red-900 rounded px-1">in dev</span> */}
          </div>
          <div className="flex gap-4 w-full justify-between hover:cursor-pointer hover:bg-[#6E6E6E] p-1 rounded-lg">
            <span className="opacity-50 rounded ">Desktop</span>
            <span className="bg-red-900 rounded px-1 ">in dev</span>
          </div>
          <div className="flex gap-4 w-full justify-between hover:cursor-pointer hover:bg-[#6E6E6E] p-1 rounded-lg">
            <span className=" opacity-50 rounded">AI</span>
            <span className="bg-red-900 rounded px-1 ">in dev</span>
          </div>
        </div>
      )}

      {/* {currentScreenTreeState === "welcome" && (
        <WelcomeSection isChatOpen={isChatOpen} />
      )} */}

      {/* {currentScreenTreeState !== "welcome" &&
        currentScreenTreeState !== "screenTree" && (
          <div className="flex justify-center items-center h-full w-full">
            {currentScreenTreeState === "loading" && <div>Loading...</div>}
            {currentScreenTreeState === "generating" && (
              <div>Generating Template...</div>
            )}
          </div>
        )} */}
      {/* {currentScreenTreeState === "screenTree" && <ScreenTree />} */}

      {/* {currentScreenTreeState === "welcome" && (
				<div className="flex-end mt-auto flex flex-col items-center justify-center bg-[#1A1A1A] p-8">
					<ChatMessageContainer
						isChatOpen={isChatOpen}
						messages={messages}
						loading={loading}
						closeChat={closeChat}
					/>
					<ChatInputBox
						setInput={setInput}
						input={input}
						isChatOpen={isChatOpen}
						handleSend={handleSend}
						closeChat={closeChat}
					/>
				</div>
			)} */}
      <Templates />
    </main>
  );
}

interface WelcomeSectionProps {
	isChatOpen: boolean;
}

function WelcomeSection({ isChatOpen }: WelcomeSectionProps) {
	return (
		<div
			className={`flex flex-col items-center justify-center bg-[#1A1A1A] px-6 text-gray-300  transition-opacity duration-300 ${
				isChatOpen ? "hidden opacity-0" : "opacity-100"
			}`}
		>
			<Image src="/logo AIX.png" alt="Mascot" width={136} height={68} />
			{/* <h1 className="text-xl font-bold mb-3 text-center">Welcome to Artifex!</h1>
			<p className="text-center text-sm max-w-lg mb-8 leading-relaxed">
				Please note that the software is under development, and you are using the beta
				version. If you notice an error, please contact us through support.
			</p> */}

			{/* <div className="bg-black rounded-full p-4 mb-4 shadow-lg">
				<Image src="/image 94.png" alt="Centered Icon" width={64} height={64} />
			</div> */}


		</div>
	);
}
