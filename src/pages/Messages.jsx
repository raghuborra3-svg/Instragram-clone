import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import Avatar from '../components/Avatar';
import {
  Send,
  Heart,
  Phone,
  Video,
  Info,
  Smile,
  CheckCheck,
  Search,
  ArrowLeft
} from 'lucide-react';

const quickReplies = [
  'Hey! How are you doing? 👋',
  'Sounds like a plan! Let us catch up ☕',
  'Awesome work on the project! 🚀',
  'Haha totally agree! 😂',
  'See you soon! 👍'
];

const Messages = () => {
  const {
    messagesList,
    activeChatUserId,
    setActiveChatUserId,
    handleSendMessage,
    showToast
  } = useApp();

  const [inputMsg, setInputMsg] = useState('');
  const [chatSearch, setChatSearch] = useState('');
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef(null);

  const activeConversation =
    messagesList.find((conv) => conv.userId === activeChatUserId) || messagesList[0];

  // Auto scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    handleSendMessage(inputMsg);
    setInputMsg('');
  };

  const handleQuickHeart = () => {
    handleSendMessage('❤️');
  };

  const handleSelectChat = (userId) => {
    setActiveChatUserId(userId);
    setShowMobileChat(true);
  };

  const filteredConversations = messagesList.filter(
    (c) =>
      c.user.name.toLowerCase().includes(chatSearch.toLowerCase()) ||
      c.user.username.toLowerCase().includes(chatSearch.toLowerCase())
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4 py-3 sm:py-6 pb-24 md:pb-8">
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs flex h-[82vh] max-h-[700px]">
        
        {/* Left Side: Conversation List */}
        <div
          className={`w-full md:w-80 border-r border-neutral-200 flex flex-col shrink-0 ${
            showMobileChat ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Header */}
          <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
            <h2 className="font-bold text-base text-neutral-900">Messages</h2>
            <span className="text-xs bg-neutral-100 text-neutral-600 font-semibold px-2 py-0.5 rounded-full">
              {messagesList.length} chats
            </span>
          </div>

          {/* Search Contacts */}
          <div className="p-3 border-b border-neutral-100">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3" />
              <input
                type="text"
                placeholder="Search chats..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                className="w-full bg-neutral-100 text-xs pl-8 pr-3 py-2 rounded-xl focus:bg-white focus:outline-none border border-transparent focus:border-neutral-300 transition-all"
              />
            </div>
          </div>

          {/* Contacts List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-neutral-100">
            {filteredConversations.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1];
              const isSelected = conv.userId === activeChatUserId;

              return (
                <div
                  key={conv.userId}
                  onClick={() => handleSelectChat(conv.userId)}
                  className={`p-3.5 flex items-center gap-3 cursor-pointer transition-colors ${
                    isSelected ? 'bg-neutral-100/80' : 'hover:bg-neutral-50'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Avatar name={conv.user.name} size="lg" />
                    {conv.user.status?.includes('Online') && (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs sm:text-sm font-bold text-neutral-900 truncate">
                        {conv.user.name}
                      </h4>
                      <span className="text-[10px] text-neutral-400">
                        {lastMsg ? lastMsg.timestamp : ''}
                      </span>
                    </div>
                    <div className="text-xs text-neutral-500 truncate mt-0.5">
                      {lastMsg ? lastMsg.text : 'No messages yet'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Chat Window */}
        <div
          className={`flex-1 flex-col bg-neutral-50/50 ${
            showMobileChat ? 'flex' : 'hidden md:flex'
          }`}
        >
          {/* Chat Header */}
          <div className="p-3.5 bg-white border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Back button for mobile */}
              <button
                onClick={() => setShowMobileChat(false)}
                className="md:hidden p-1 text-neutral-600 hover:text-neutral-900 cursor-pointer"
                title="Back to messages"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <Avatar name={activeConversation.user.name} size="md" />
              <div>
                <h4 className="text-sm font-bold text-neutral-900 leading-snug">
                  {activeConversation.user.name}
                </h4>
                <span className="text-[11px] text-emerald-600 font-medium">
                  {activeConversation.user.status || 'Active now'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-neutral-600">
              <button
                onClick={() => showToast('Audio call (Demo)')}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                onClick={() => showToast('Video call (Demo)')}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4" />
              </button>
              <button
                onClick={() => showToast(`User: @${activeConversation.user.username}`)}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
            {activeConversation.messages.map((msg) => {
              const isMe = msg.sender === 'me';

              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  {!isMe && (
                    <Avatar name={activeConversation.user.name} size="xs" />
                  )}

                  <div
                    className={`max-w-[75%] sm:max-w-[65%] px-4 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                      isMe
                        ? 'bg-sky-500 text-white rounded-br-xs'
                        : 'bg-white text-neutral-800 border border-neutral-200 rounded-bl-xs'
                    }`}
                  >
                    <div>{msg.text}</div>
                    <div
                      className={`text-[9px] mt-1 text-right flex items-center justify-end gap-1 ${
                        isMe ? 'text-white/80' : 'text-neutral-400'
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      {isMe && <CheckCheck className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies Suggestions Bar */}
          <div className="px-3 pt-2 pb-1 bg-white flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-neutral-100">
            <span className="text-[10px] uppercase font-bold text-neutral-400 shrink-0">
              Quick:
            </span>
            {quickReplies.map((reply, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(reply)}
                className="text-[11px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-medium px-2.5 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {reply}
              </button>
            ))}
          </div>

          {/* Message Input Box */}
          <div className="p-3 bg-white border-t border-neutral-100">
            <form onSubmit={handleSend} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInputMsg((prev) => prev + ' 😊')}
                className="text-neutral-400 hover:text-neutral-600 p-1 cursor-pointer"
              >
                <Smile className="w-5 h-5" />
              </button>

              <input
                type="text"
                placeholder={`Message ${activeConversation.user.name}...`}
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="flex-1 text-xs sm:text-sm bg-neutral-100 rounded-full px-4 py-2.5 focus:bg-white focus:outline-none border border-transparent focus:border-neutral-300"
              />

              {inputMsg.trim() ? (
                <button
                  type="submit"
                  className="bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs px-4 py-2 rounded-full cursor-pointer transition-colors shadow-xs"
                >
                  Send
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickHeart}
                  className="text-pink-500 hover:scale-110 p-1 transition-transform cursor-pointer"
                  title="Send Heart"
                >
                  <Heart className="w-5 h-5 fill-current" />
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
