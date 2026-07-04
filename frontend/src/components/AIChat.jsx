import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { askGroq } from "../services/groqService";
import { GlassCard, LiveIndicator } from "./shared/UIComponents";

const quickQuestions = [
  { label: "Highest Load?", question: "Which phase has the highest load?" },
  { label: "Battery Status?", question: "What is the battery status?" },
  { label: "Transformer Health?", question: "Is the transformer healthy?" },
  { label: "Solar Status?", question: "What is the solar status?" },
];

export const AIChat = ({ energyData = {}, isOffline = true }) => {
  const [question, setQuestion] = React.useState("");
  const [response, setResponse] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [lastQuestion, setLastQuestion] = React.useState("");

  const handleAsk = async (selectedQuestion = question) => {
    const cleanQuestion = selectedQuestion.trim();
    if (!cleanQuestion || loading) return;

    setQuestion(cleanQuestion);
    setLastQuestion(cleanQuestion);
    setResponse("");
    setLoading(true);

    const answer = await askGroq(cleanQuestion, energyData);
    setResponse(answer);
    setLoading(false);
  };

  return (
    <GlassCard className="lg:col-span-2">
      <div className="flex h-full flex-col space-y-4">
        <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2 py-1 text-sm font-black text-cyan-300"
            >
              AI
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">AI ENERGY ASSISTANT</h3>
              <p className="mt-1 text-xs text-slate-400">Powered by Groq</p>
            </div>
          </div>
          <LiveIndicator label="READY" />
        </div>

        <div
          className="flex min-h-44 flex-1 flex-col justify-center space-y-4 overflow-y-auto rounded-lg border border-slate-700/40 bg-slate-950/30 p-4"
          aria-live="polite"
        >
          {!lastQuestion && !loading && (
            <p className="text-center text-sm text-slate-400">
              {isOffline
                ? "ESP32 offline. General chat and last-known energy analysis are available."
                : "Ask about live energy data or chat about anything."}
            </p>
          )}

          <AnimatePresence>
            {lastQuestion && (
              <motion.div
                key={lastQuestion}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-lg border border-cyan-500/50 bg-cyan-500/20 px-4 py-3 text-cyan-100">
                  <p className="mb-1 text-xs font-semibold text-cyan-300">You</p>
                  <p className="text-sm leading-relaxed">{lastQuestion}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="rounded-lg border border-purple-500/30 bg-purple-500/20 px-4 py-3">
                <div className="flex gap-2" aria-label="Groq is thinking">
                  {[1, 2, 3].map((dot) => (
                    <motion.div
                      key={dot}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.12 }}
                      className="h-2 w-2 rounded-full bg-purple-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {response && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="max-w-[90%] rounded-lg border border-purple-500/50 bg-purple-500/20 px-4 py-3 text-purple-100">
                <p className="mb-1 text-xs font-semibold text-purple-300">Groq</p>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{response}</p>
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs text-slate-400">Quick questions</p>
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.map(({ label, question: prompt }) => (
              <motion.button
                key={label}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAsk(prompt)}
                disabled={loading}
                className="rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-2 text-left text-xs text-slate-300 transition-all hover:border-cyan-500/40 hover:bg-slate-800 disabled:cursor-wait disabled:opacity-50"
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        <form
          className="flex gap-2 border-t border-slate-700/50 pt-4"
          onSubmit={(event) => {
            event.preventDefault();
            handleAsk();
          }}
        >
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            disabled={loading}
            placeholder="Ask about energy data or anything else..."
            className="flex-1 rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/50 focus:outline-none disabled:opacity-60"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={loading || !question.trim()}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Asking..." : "Ask"}
          </motion.button>
        </form>
      </div>
    </GlassCard>
  );
};

export default AIChat;
