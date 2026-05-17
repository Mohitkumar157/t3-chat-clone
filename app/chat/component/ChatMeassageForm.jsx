"use client"
import { Send } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
function ChatMeassageForm({ initialMessage, onMessageChange }) {
    const [messages, setMessage] = useState("");
    useEffect(() => {
        if (initialMessage) {
            setMessage(initialMessage);
            onMessageChange?.("")
        }
    }, [initialMessage, onMessageChange]);


    const handelSubmit = async (e) => {
        try {
            e.preventDefault();
            console.log("Message sent successfully...");

        } catch (error) {
            console.log(error);

        }
    }

    return (
        <div className="w-full max-w-3xl mx-auto pb-6! px-4!">
            <form onSubmit={() => { }}
                className="relative rounded-xl border-border transition-all shadow-sm"
            >
                <Textarea
                    value={messages}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handelSubmit(e)
                        }
                    }}
                    placeholder="Type your message here..."
                    className={"resize-none border-0 bg-transparent px-4! py-4! min-h-auto text-base focus-visible:ring-0 focus-visible:ring-offset-0"}
                />
                <div className="w-full flex justify-between items-center px-3! py-2! border-t border-border">
                    <Button
                        variant="outline"
                        className={"px-3! py-2! cursor-pointer"}>
                        Select a Model
                    </Button>
                    <Button
                        disabled={!messages.trim()}
                        variant="gost cursor-pointer">
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default ChatMeassageForm
