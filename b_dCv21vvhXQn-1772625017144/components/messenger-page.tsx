"use client"
 
import { useState, useEffect } from "react"
import { ArrowLeft, Camera, Image as ImageIcon, Mic, MicOff, Send, Phone, Video, Info, Search, MoreHorizontal, Check, CheckCheck } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { UserAvatar } from "./user-avatar"
import { users } from "@/lib/data"

interface ChatPreview {
  id: string
  user: typeof users[0]
  lastMessage: string
  time: string
  unread: number
  isOnline: boolean
  isTyping?: boolean
}

interface Message {
  id: string
  text?: string
  image?: string
  voice?: { duration: string }
  sender: "me" | "them"
  time: string
  read: boolean
}

const initialChatPreviews: ChatPreview[] = [
  {
    id: "ch1",
    user: users[0],
    lastMessage: "Salom! Bugun Registon borasan mi?",
    time: "2 min",
    unread: 2,
    isOnline: true,
  },
  {
    id: "ch2",
    user: users[2],
    lastMessage: "Plov retseptini yubordim!",
    time: "15 min",
    unread: 1,
    isOnline: true,
  },
  {
    id: "ch3",
    user: users[1],
    lastMessage: "Rasm juda chiroyli chiqdi",
    time: "1 soat",
    unread: 0,
    isOnline: false,
  },
  {
    id: "ch4",
    user: users[4],
    lastMessage: "Ertaga uchrashuvga kelasan mi?",
    time: "2 soat",
    unread: 0,
    isOnline: true,
    isTyping: true,
  },
  {
    id: "ch5",
    user: users[3],
    lastMessage: "Chimgonga sayohat rejasini ko'rdim",
    time: "3 soat",
    unread: 0,
    isOnline: false,
  },
  {
    id: "ch6",
    user: users[5],
    lastMessage: "Yangi postingiz zo'r ekan!",
    time: "5 soat",
    unread: 0,
    isOnline: false,
  },
  {
    id: "ch7",
    user: users[6],
    lastMessage: "Rahmat! Juda yoqdi menga",
    time: "1 kun",
    unread: 0,
    isOnline: false,
  },
]

const initialChatMessages: Record<string, Message[]> = {
  ch1: [
    { id: "m1", text: "Salom Ali! Qalesan?", sender: "me", time: "10:30", read: true },
    { id: "m2", text: "Yaxshi rahmat! Senam yaxshimi?", sender: "them", time: "10:31", read: true },
    { id: "m3", text: "Yaxshi! Bugun nima ish bor?", sender: "me", time: "10:32", read: true },
    { id: "m4", image: "/images/registan.jpg", sender: "them", time: "10:33", read: true },
    { id: "m5", text: "Bugun Registon borasan mi? Juda chiroyli ob-havo!", sender: "them", time: "10:33", read: true },
    { id: "m6", text: "Salom! Bugun Registon borasan mi?", sender: "them", time: "10:35", read: false },
  ],
  ch2: [
    { id: "m1", text: "Nigora, plov retseptini yubora olasanmi?", sender: "me", time: "09:00", read: true },
    { id: "m2", text: "Albatta! Hozir yozib beraman", sender: "them", time: "09:05", read: true },
    { id: "m3", voice: { duration: "0:32" }, sender: "them", time: "09:06", read: true },
    { id: "m4", text: "Plov retseptini yubordim!", sender: "them", time: "09:10", read: false },
  ],
}

interface ChatViewProps {
  chat: ChatPreview
  messages: Message[]
  onMessagesChange: (messages: Message[]) => void
  onBack: () => void
  onMarkRead: () => void
}

function ChatView({ chat, messages, onMessagesChange, onBack, onMarkRead }: ChatViewProps) {
  const [messageText, setMessageText] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const [showAttachment, setShowAttachment] = useState(false)

  // Mark all messages in this chat as read when opening / when messages change
  useEffect(() => {
    const hasUnread = messages.some((m) => !m.read && m.sender === "them")
    if (!hasUnread) return

    const updated = messages.map((m) =>
      m.sender === "them" ? { ...m, read: true } : m
    )
    onMessagesChange(updated)
    onMarkRead()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages])

  function handleSend() {
    if (!messageText.trim()) return
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      text: messageText,
      sender: "me",
      time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
      read: false,
    }
    onMessagesChange([...messages, newMsg])
    setMessageText("")
  }

  function handleSendImage(img: string) {
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      image: img,
      sender: "me",
      time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
      read: false,
    }
    onMessagesChange([...messages, newMsg])
    setShowAttachment(false)
  }

  function handleVoice() {
    setIsRecording(true)
    setTimeout(() => {
      const newMsg: Message = {
        id: `m-${Date.now()}`,
        voice: { duration: "0:05" },
        sender: "me",
        time: new Date().toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }),
        read: false,
      }
      onMessagesChange([...messages, newMsg])
      setIsRecording(false)
    }, 2000)
  }

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="flex h-full flex-col bg-background"
    >
      {/* Chat Header */}
      <div className="flex items-center gap-3 border-b border-border bg-card px-3 py-2.5">
        <button onClick={onBack} className="text-foreground" aria-label="Orqaga">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="relative">
          <UserAvatar name={chat.user.name} size="sm" />
          {chat.isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-gekko" />
          )}
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">{chat.user.name}</p>
          <p className="text-xs text-muted-foreground">
            {chat.isTyping ? (
              <span className="text-gekko">yozmoqda...</span>
            ) : chat.isOnline ? (
              "faol"
            ) : (
              `oxirgi marta: ${chat.time} oldin`
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-foreground" aria-label="Qo'ng'iroq"><Phone className="h-5 w-5" /></button>
          <button className="text-foreground" aria-label="Video qo'ng'iroq"><Video className="h-5 w-5" /></button>
          <button className="text-muted-foreground" aria-label="Ma'lumot"><Info className="h-5 w-5" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-4 scrollbar-hide">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-3.5 py-2 ${
                msg.sender === "me"
                  ? "rounded-br-md bg-gekko text-foreground"
                  : "rounded-bl-md bg-secondary text-secondary-foreground"
              }`}
            >
              {msg.image && (
                <div className="mb-1 overflow-hidden rounded-xl">
                  <img src={msg.image} alt="Rasm" className="aspect-[4/3] w-52 object-cover" />
                </div>
              )}
              {msg.voice && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-0.5 rounded-full ${msg.sender === "me" ? "bg-foreground/60" : "bg-muted-foreground/60"}`}
                        style={{ height: `${Math.random() * 16 + 4}px` }}
                      />
                    ))}
                  </div>
                  <span className={`text-xs ${msg.sender === "me" ? "text-foreground/70" : "text-muted-foreground"}`}>
                    {msg.voice.duration}
                  </span>
                </div>
              )}
              {msg.text && <p className="text-sm leading-relaxed">{msg.text}</p>}
              <div className={`mt-1 flex items-center justify-end gap-1 ${msg.sender === "me" ? "text-foreground/60" : "text-muted-foreground"}`}>
                <span className="text-[10px]">{msg.time}</span>
                {msg.sender === "me" && (
                  msg.read
                    ? <CheckCheck className="h-3 w-3" />
                    : <Check className="h-3 w-3" />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Photo attachment panel */}
      <AnimatePresence>
        {showAttachment && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-card"
          >
            <div className="grid grid-cols-4 gap-1 p-2">
              {["/images/registan.jpg", "/images/plov.jpg", "/images/tashkent-city.jpg", "/images/chimgan.jpg", "/images/minor-mosque.jpg", "/images/chorsu-bazaar.jpg", "/images/bukhara.jpg", "/images/samsa.jpg"].map((img, i) => (
                <button
                  key={i}
                  onClick={() => handleSendImage(img)}
                  className="relative aspect-square overflow-hidden rounded-lg transition-opacity active:opacity-70"
                >
                  <img src={img} alt={`Galereya ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Bar */}
      <div className="border-t border-border bg-card px-3 py-2.5">
        {isRecording ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="flex flex-1 items-center gap-2 rounded-full bg-destructive/10 px-4 py-2.5">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-destructive" />
              <span className="text-sm text-destructive-foreground">Yozilmoqda...</span>
              <div className="ml-auto flex items-center gap-1">
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [4, Math.random() * 16 + 4, 4] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                    className="w-0.5 rounded-full bg-destructive-foreground/60"
                  />
                ))}
              </div>
            </div>
            <button onClick={() => setIsRecording(false)} className="text-destructive-foreground" aria-label="Bekor qilish">
              <MicOff className="h-6 w-6" />
            </button>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAttachment(!showAttachment)}
              className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Kamera"
            >
              <Camera className="h-6 w-6" />
            </button>
            <button
              onClick={() => setShowAttachment(!showAttachment)}
              className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Galereya"
            >
              <ImageIcon className="h-6 w-6" />
            </button>
            <div className="flex flex-1 items-center rounded-full bg-secondary px-4 py-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Xabar yozing..."
                className="flex-1 bg-transparent text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
            {messageText.trim() ? (
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                onClick={handleSend}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gekko text-background"
                aria-label="Yuborish"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            ) : (
              <button
                onClick={handleVoice}
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Ovozli xabar"
              >
                <Mic className="h-6 w-6" />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function MessengerPage({ onBack }: { onBack: () => void }) {
  const [activeChat, setActiveChat] = useState<ChatPreview | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [chatPreviews, setChatPreviews] = useState<ChatPreview[]>(initialChatPreviews)
  const [chatMessages, setChatMessages] = useState<Record<string, Message[]>>(
    () => initialChatMessages
  )

  const filteredChats = searchQuery
    ? chatPreviews.filter((c) =>
        c.user.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : chatPreviews

  const onlineUsers = chatPreviews.filter((c) => c.isOnline)

  function handleOpenChat(chat: ChatPreview) {
    setActiveChat(chat)
    // mark unread for that chat as read
    setChatPreviews((prev) =>
      prev.map((c) =>
        c.id === chat.id ? { ...c, unread: 0 } : c
      )
    )
  }

  function handleMessagesChange(chatId: string, messages: Message[]) {
    setChatMessages((prev) => ({
      ...prev,
      [chatId]: messages,
    }))
    const last = messages[messages.length - 1]
    if (!last) return
    setChatPreviews((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              lastMessage: last.text ?? (last.image ? "Rasm yuborildi" : last.voice ? "Ovozli xabar" : c.lastMessage),
              time: last.time,
            }
          : c
      )
    )
  }

  return (
    <div className="flex h-full flex-col">
      <AnimatePresence mode="wait">
        {activeChat ? (
          <ChatView
            key="chat"
            chat={activeChat}
            messages={chatMessages[activeChat.id] ?? []}
            onMessagesChange={(messages) => handleMessagesChange(activeChat.id, messages)}
            onBack={() => setActiveChat(null)}
            onMarkRead={() =>
              setChatPreviews((prev) =>
                prev.map((c) =>
                  c.id === activeChat.id ? { ...c, unread: 0 } : c
                )
              )
            }
          />
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
              <button onClick={onBack} className="text-foreground" aria-label="Orqaga">
                <ArrowLeft className="h-6 w-6" />
              </button>
              <h2 className="flex-1 text-lg font-bold text-foreground">Xabarlar</h2>
              <button className="text-muted-foreground" aria-label="Yana">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>

            {/* Search */}
            <div className="px-4 py-2.5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Qidiruv..."
                  className="w-full rounded-xl bg-secondary py-2 pl-10 pr-4 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gekko/30"
                />
              </div>
            </div>

            {/* Online Now */}
            {!searchQuery && onlineUsers.length > 0 && (
              <div className="border-b border-border px-4 pb-3">
                <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Hozir faol</p>
                <div className="scrollbar-hide flex gap-4 overflow-x-auto">
                  {onlineUsers.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => handleOpenChat(chat)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="relative">
                        <UserAvatar name={chat.user.name} size="md" />
                        <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card bg-gekko" />
                      </div>
                      <span className="max-w-[56px] truncate text-xs text-foreground">
                        {chat.user.name.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              <p className="px-4 pb-1.5 pt-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Xabarlar</p>
              {filteredChats.map((chat, i) => (
                <motion.button
                  key={chat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => handleOpenChat(chat)}
                  className="flex w-full items-center gap-3 px-4 py-3 transition-colors hover:bg-accent active:bg-accent"
                >
                  <div className="relative">
                    <UserAvatar name={chat.user.name} size="md" />
                    {chat.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-gekko" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col items-start overflow-hidden">
                    <p className={`text-sm ${chat.unread > 0 ? "font-bold text-foreground" : "font-medium text-foreground"}`}>
                      {chat.user.name}
                    </p>
                    <p className={`max-w-full truncate text-xs ${chat.unread > 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                      {chat.isTyping ? (
                        <span className="text-gekko">yozmoqda...</span>
                      ) : (
                        chat.lastMessage
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className={`text-[10px] ${chat.unread > 0 ? "font-semibold text-gekko" : "text-muted-foreground"}`}>
                      {chat.time}
                    </span>
                    {chat.unread > 0 && (
                      <div className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gekko px-1.5">
                        <span className="text-[10px] font-bold text-background">{chat.unread}</span>
                      </div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
