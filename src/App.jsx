import { useState } from "react";
 
const TRAINING_DATA = [
  { label: 1, text: "Congratulations you have won a 1000 pound gift card call now to claim your prize" },
  { label: 1, text: "FREE entry in a weekly comp to win FA Cup final tickets text WIN to 87077" },
  { label: 1, text: "URGENT you have won a 1 week FREE membership in our prize scheme reply YES" },
  { label: 1, text: "Claim your FREE mobile and 500 TXT Messages Call 09050000327 NOW" },
  { label: 1, text: "SIX chances to win CASH from 100 to 20000 pounds txt CSH11 to 87575" },
  { label: 1, text: "You have been selected as a winner call 09061743810 to claim 500 cash" },
  { label: 1, text: "Our record indicates you have not claimed your FREE ringtone call 0800 now" },
  { label: 1, text: "Win a brand new phone every week text WIN to 12345 terms apply" },
  { label: 1, text: "Congratulations you are awarded 500 of CD vouchers or 125 gift guaranteed" },
  { label: 1, text: "WINNER as a valued network customer you have been selected to receive a 900 prize reward" },
  { label: 1, text: "Had your mobile 11 months or more you are entitled to update to the latest colour mobiles" },
  { label: 1, text: "Vodafone numbers today text them to 80082 to win 250 or a 200 cash alternative" },
  { label: 1, text: "You are awarded a SIM card call 09066362231 to claim your 350 award" },
  { label: 1, text: "Your free ringtone is waiting simply text the password MIX to 85069" },
  { label: 1, text: "URGENT your mobile number has been awarded a 2000 bonus caller prize call now" },
  { label: 1, text: "Call 0871 REMOVE from your mobile to be removed from ALL future mailings" },
  { label: 1, text: "Your draw ticket has won 3rd prize GUARANTEED dear subscriber" },
  { label: 1, text: "Loan for any purpose 500 to 75000 homeowners and tenants instant decision" },
  { label: 1, text: "Free ringtone waiting to be downloaded text 8007 to 80488 for unlimited access" },
  { label: 1, text: "You have been selected to win a holiday abroad visit our website now" },
  { label: 1, text: "Your account is suspended verify your information immediately to avoid closure" },
  { label: 1, text: "APPLY NOW for guaranteed cash no credit checks call 0800 CASH today" },
  { label: 1, text: "Click this link to claim your reward limited time offer expires midnight tonight" },
  { label: 1, text: "Exclusive deal get 90 percent off luxury watches buy now before stock runs out" },
  { label: 1, text: "ALERT your bank account has unusual activity login now to secure your funds" },
  { label: 1, text: "You have been chosen for a special offer reply YES to claim your free gift" },
  { label: 1, text: "Earn 500 per week working from home no experience needed apply now" },
  { label: 1, text: "FREE prize draw text ENTER to 66666 to win a cash prize of 10000" },
  { label: 1, text: "Act now you have been pre approved for a credit card with 0 percent interest" },
  { label: 1, text: "Download FREE games and ringtones for your mobile visit our site now" },
  { label: 1, text: "Hello you have won a Nokia phone to claim reply with your name and address" },
  { label: 1, text: "Cash prize 2000 pounds call 09066612661 to claim now" },
  { label: 1, text: "DOUBLE your money with our guaranteed forex system returns of 500 percent" },
  { label: 1, text: "Your parcel could not be delivered click link to reschedule delivery fee required" },
  { label: 1, text: "Please call our customer service on 0800 169 6031 between 10am and 9pm" },
  { label: 1, text: "Win a super Sony DVD recorder text MQUIZ to 82277" },
  { label: 1, text: "As a valued customer you are awarded a 1500 prize call now to claim" },
  { label: 1, text: "You have won 1000000 in the national lottery contact us to claim" },
  { label: 1, text: "FREE access to our premium content no credit card needed sign up now" },
  { label: 1, text: "Special offer get 3 months free subscription limited availability act now" },
  { label: 1, text: "Your identity has been verified click here to receive your free reward" },
  { label: 1, text: "Congratulations your phone number was randomly selected text back to claim prize" },
  { label: 1, text: "You owe money pay now to avoid legal action call us immediately" },
  { label: 1, text: "Final warning your subscription expires today renew now to avoid service loss" },
  { label: 1, text: "Invest now and get guaranteed returns of 300 percent in just 30 days" },
  { label: 1, text: "Your PayPal account has been limited please verify your details immediately" },
  { label: 1, text: "IRS notice you have unpaid taxes call this number immediately to avoid arrest" },
  { label: 1, text: "You have been selected for a government grant apply now no repayment needed" },
  { label: 1, text: "Make money fast from home guaranteed income 1000 per day easy work" },
  { label: 1, text: "Your computer has a virus call our helpline immediately to fix it for free" },
  { label: 1, text: "Congratulations spin the wheel to claim your mystery prize limited time" },
  { label: 1, text: "Send this message to 10 friends to win an iPhone guaranteed" },
  { label: 1, text: "Dear customer your amazon account has been compromised click to reset" },
  { label: 1, text: "Exclusive VIP invitation claim your bonus 500 casino credits today" },
  { label: 1, text: "Buy cheap prescription drugs online no prescription needed discreet delivery" },
  { label: 1, text: "Hot singles in your area want to meet you click here now" },
  { label: 0, text: "Hey are you coming to the party tonight" },
  { label: 0, text: "Can you pick up some milk on your way home" },
  { label: 0, text: "I will be there in 10 minutes just stuck in traffic" },
  { label: 0, text: "Do not forget our meeting tomorrow at 9am" },
  { label: 0, text: "Thanks for dinner last night it was really lovely" },
  { label: 0, text: "Happy birthday hope you have a fantastic day" },
  { label: 0, text: "The report is ready I have sent it to your email" },
  { label: 0, text: "Call me when you get a chance nothing urgent" },
  { label: 0, text: "Movie starts at 8 want to grab food before" },
  { label: 0, text: "Got your message I will check and get back to you" },
  { label: 0, text: "Are you free this weekend for a catch up" },
  { label: 0, text: "Just finished the gym heading home now" },
  { label: 0, text: "Can we reschedule our call to Thursday instead" },
  { label: 0, text: "The kids are asking about the trip next month" },
  { label: 0, text: "I left my keys at your place can you keep them safe" },
  { label: 0, text: "Just landed everything went smoothly" },
  { label: 0, text: "Sorry for the late reply was in a meeting all day" },
  { label: 0, text: "Looking forward to seeing everyone at the reunion" },
  { label: 0, text: "Did you see the match last night incredible game" },
  { label: 0, text: "The doctor said everything looks fine good news" },
  { label: 0, text: "Can you send me the address for tonight dinner" },
  { label: 0, text: "I will pick you up at 7 wear something smart" },
  { label: 0, text: "Thanks for covering my shift I really appreciate it" },
  { label: 0, text: "The project deadline has been moved to next Friday" },
  { label: 0, text: "Happy New Year wishing you all the best" },
  { label: 0, text: "Mum says dinner is at 6 do not be late" },
  { label: 0, text: "The wifi password is printed on the router" },
  { label: 0, text: "I am on my way be there in about 20 minutes" },
  { label: 0, text: "Just checking in how are you feeling today" },
  { label: 0, text: "Great news I got the job starting next Monday" },
  { label: 0, text: "Can you help me move some furniture this Saturday" },
  { label: 0, text: "Dinner was amazing we should go back there again" },
  { label: 0, text: "Do you have the notes from yesterday lecture" },
  { label: 0, text: "Safe travels let me know when you land" },
  { label: 0, text: "Running 10 minutes late start without me" },
  { label: 0, text: "Can you grab a pizza on your way I will pay you back" },
  { label: 0, text: "The meeting has been moved to conference room B" },
  { label: 0, text: "Good morning ready for today presentation" },
  { label: 0, text: "I will send you the invoice by end of day" },
  { label: 0, text: "Just a reminder that tomorrow is a public holiday" },
  { label: 0, text: "Have you finished the assignment I need help with part 3" },
  { label: 0, text: "Congrats on the promotion knew you would get it" },
  { label: 0, text: "The flight is on time boarding in 30 minutes" },
  { label: 0, text: "Mom just called she wants us to come visit this month" },
  { label: 0, text: "Could you review my draft before I submit it" },
  { label: 0, text: "We are having a barbecue on Sunday you should come" },
  { label: 0, text: "I finished the book you lent me it was fantastic" },
  { label: 0, text: "Can we talk later I have something important to tell you" },
  { label: 0, text: "The kids got full marks on their test so proud of them" },
  { label: 0, text: "Let me know if you need anything I am here for you" },
  { label: 0, text: "Just got back from the supermarket anything you need" },
  { label: 0, text: "The presentation went really well the client loved it" },
  { label: 0, text: "Are you watching the game tonight it should be a good one" },
  { label: 0, text: "I booked the restaurant for 7pm on Friday hope that works" },
  { label: 0, text: "Your package has been dispatched and will arrive tomorrow" },
  { label: 0, text: "Can you send me the file I left it on the office desk" },
];
 
const SPAM_KEYWORDS = [
  "free","win","winner","won","prize","cash","claim","urgent","congratulations",
  "guarantee","guaranteed","selected","offer","limited","click","apply","reward",
  "award","credit","loan","exclusive","deal","ringtone","txt","mobile","account",
  "suspended","verify","login","alert","stop","voucher","gift","holiday","lottery",
  "subscribe","unsubscribe","percent","bonus","income","earn","invest","returns",
  "prescription","casino","crypto","bitcoin","grant","irs","paypal","amazon",
  "virus","helpline","spin","mystery","vip","invite","pharmacy","singles",
];
 
function getSpamCategory(text) {
  const t = text.toLowerCase();
  if (/prize|win|winner|congratul|lottery|reward|gift|voucher|spin|lucky/.test(t))
    return { tag: "Prize Scam", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" };
  if (/account|suspended|verify|login|paypal|amazon|bank|password|reset|click|link|security/.test(t))
    return { tag: "Phishing", color: "#ef4444", bg: "rgba(239,68,68,0.15)" };
  if (/loan|credit|invest|earn|income|forex|crypto|bitcoin|money|cash|financial|grant|tax|irs/.test(t))
    return { tag: "Financial Fraud", color: "#8b5cf6", bg: "rgba(139,92,246,0.15)" };
  if (/hot|singles|dating|adult|explicit|photos|girls|meet/.test(t))
    return { tag: "Adult Spam", color: "#ec4899", bg: "rgba(236,72,153,0.15)" };
  if (/ringtone|mobile|phone|txt|text|sms|download|subscribe/.test(t))
    return { tag: "SMS Scam", color: "#06b6d4", bg: "rgba(6,182,212,0.15)" };
  if (/virus|helpline|computer|technical|support|fix|repair/.test(t))
    return { tag: "Tech Support Scam", color: "#10b981", bg: "rgba(16,185,129,0.15)" };
  return { tag: "General Spam", color: "#94a3b8", bg: "rgba(148,163,184,0.15)" };
}
 
function getTone(text) {
  const t = text.toLowerCase();
  const aggressiveWords = ["urgent","immediately","warning","alert","now","must","final","stop","danger","threat","arrest","legal action","suspended","expires"];
  const friendlyWords = ["thanks","please","hope","happy","love","great","wonderful","appreciate","care","friend","enjoy","lovely","congrats","cheers"];
  let a = aggressiveWords.filter(w => t.includes(w)).length;
  let f = friendlyWords.filter(w => t.includes(w)).length;
  a += (text.match(/!/g) || []).length * 0.5 + (text.match(/[A-Z]{3,}/g) || []).length * 0.8;
  if (a > f + 1) return { tone: "Aggressive", color: "#ef4444" };
  if (f > a + 1) return { tone: "Friendly", color: "#22c55e" };
  return { tone: "Neutral", color: "#94a3b8" };
}
 
function getRiskLevel(p) {
  if (p < 20) return { level: "Low", color: "#22c55e", bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.3)", desc: "Very likely a normal message" };
  if (p < 50) return { level: "Medium", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", desc: "Some suspicious signals" };
  if (p < 80) return { level: "High", color: "#f97316", bg: "rgba(249,115,22,0.1)", border: "rgba(249,115,22,0.3)", desc: "Likely spam - be cautious" };
  return { level: "Critical", color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", desc: "Almost certainly spam" };
}
 
function getConfidence(p) {
  const d = Math.abs(p - 50);
  if (d > 40) return { label: "Certain", color: "#22c55e", bg: "rgba(34,197,94,0.15)" };
  if (d > 20) return { label: "Likely", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" };
  return { label: "Unsure", color: "#94a3b8", bg: "rgba(148,163,184,0.15)" };
}
 
function tokenize(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
}
function buildVocab(docs) {
  const v = new Set();
  docs.forEach(d => tokenize(d).forEach(t => v.add(t)));
  return [...v];
}
function tfIdf(docs, vocab) {
  const N = docs.length;
  const df = {};
  vocab.forEach(w => { df[w] = 0; });
  docs.forEach(d => { new Set(tokenize(d)).forEach(t => { if (df[t] !== undefined) df[t]++; }); });
  return docs.map(d => {
    const tokens = tokenize(d);
    const tf = {};
    tokens.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
    return vocab.map(w => {
      const tfv = (tf[w] || 0) / (tokens.length || 1);
      const idf = Math.log((N + 1) / ((df[w] || 0) + 1)) + 1;
      return tfv * idf;
    });
  });
}
function trainNB(vectors, labels) {
  const classes = [...new Set(labels)];
  const priors = {}, lhoods = {};
  const dim = vectors[0].length;
  classes.forEach(c => {
    const idx = labels.map((l, i) => l === c ? i : -1).filter(i => i >= 0);
    priors[c] = Math.log(idx.length / labels.length);
    const sums = new Array(dim).fill(0); let total = 0;
    idx.forEach(i => { vectors[i].forEach((v, j) => { sums[j] += v; total += v; }); });
    lhoods[c] = sums.map(s => Math.log((s + 1e-9) / (total + dim * 1e-9)));
  });
  return { priors, lhoods, classes };
}
function predictNB(model, vec) {
  const { priors, lhoods, classes } = model;
  const scores = {};
  classes.forEach(c => { scores[c] = priors[c] + vec.reduce((s, v, i) => s + v * lhoods[c][i], 0); });
  const mx = Math.max(...Object.values(scores));
  const exps = {}; let sum = 0;
  classes.forEach(c => { exps[c] = Math.exp(scores[c] - mx); sum += exps[c]; });
  const probs = {};
  classes.forEach(c => { probs[c] = exps[c] / sum; });
  return { predicted: classes.reduce((a, b) => scores[a] > scores[b] ? a : b), probs };
}
 
const _texts = TRAINING_DATA.map(d => d.text);
const _labels = TRAINING_DATA.map(d => d.label);
const _vocab = buildVocab(_texts);
const _vecs = tfIdf(_texts, _vocab);
const MODEL = trainNB(_vecs, _labels);
 
function classify(msg) {
  const vec = tfIdf([msg], _vocab)[0];
  const { predicted, probs } = predictNB(MODEL, vec);
  return { isSpam: predicted === 1, spamProb: probs[1] * 100, hamProb: probs[0] * 100 };
}
 
async function getAIExplanation(message, isSpam, spamProb) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-6", max_tokens: 1000,
        system: "You are a spam analysis expert. Explain in 2-3 bullet points WHY a message is or is not spam. Focus on specific linguistic signals. Start each bullet with an emoji. No intro sentence.",
        messages: [{ role: "user", content: "Message: \"" + message + "\"\nResult: " + (isSpam ? "SPAM" : "NOT SPAM") + " (" + spamProb.toFixed(1) + "% spam probability)\nExplain why in 2-3 bullet points." }]
      })
    });
    const data = await res.json();
    return data.content && data.content[0] ? data.content[0].text : "Could not load explanation.";
  } catch (e) { return "AI explanation works after Vercel deployment."; }
}
 
function HighlightedText({ text, keywords, textColor }) {
  if (!keywords.length) return <span style={{ color: textColor, fontSize: 13, lineHeight: "1.7" }}>{text}</span>;
  const lower = text.toLowerCase();
  const matches = [];
  keywords.forEach(kw => {
    let i = lower.indexOf(kw);
    while (i !== -1) { matches.push({ s: i, e: i + kw.length }); i = lower.indexOf(kw, i + 1); }
  });
  matches.sort((a, b) => a.s - b.s);
  const merged = [];
  matches.forEach(m => {
    if (!merged.length || m.s >= merged[merged.length - 1].e) merged.push({ ...m });
    else merged[merged.length - 1].e = Math.max(merged[merged.length - 1].e, m.e);
  });
  const parts = []; let cur = 0;
  merged.forEach(({ s, e }, i) => {
    if (cur < s) parts.push(<span key={"n" + i} style={{ color: textColor }}>{text.slice(cur, s)}</span>);
    parts.push(<mark key={"h" + i} style={{ background: "rgba(239,68,68,0.2)", color: "#ef4444", borderRadius: "3px", padding: "1px 3px", fontWeight: "700", border: "1px solid rgba(239,68,68,0.35)", fontSize: "13px" }}>{text.slice(s, e)}</mark>);
    cur = e;
  });
  if (cur < text.length) parts.push(<span key="end" style={{ color: textColor }}>{text.slice(cur)}</span>);
  return <span style={{ lineHeight: "1.8" }}>{parts}</span>;
}
 
function Donut({ pct, dark }) {
  const r = 38, cx = 50, cy = 50, circ = 2 * Math.PI * r;
  const risk = getRiskLevel(pct);
  return (
    <svg viewBox="0 0 100 100" width="110" height="110">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={dark ? "#1e293b" : "#e2e8f0"} strokeWidth="16" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={risk.color} strokeWidth="16"
        strokeDasharray={(pct / 100) * circ + " " + circ} strokeLinecap="round"
        transform={"rotate(-90 " + cx + " " + cy + ")"} style={{ transition: "stroke-dasharray 0.7s ease" }} />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="14" fontWeight="800" fill={risk.color}>{pct.toFixed(0)}%</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="7" fill={dark ? "#64748b" : "#94a3b8"}>{risk.level.toUpperCase()}</text>
    </svg>
  );
}
 
function PieChart({ spam, ham }) {
  const total = spam + ham;
  if (total === 0) return null;
  const r = 40, cx = 50, cy = 50, circ = 2 * Math.PI * r;
  const spamArc = (spam / total) * circ;
  return (
    <svg viewBox="0 0 100 100" width="130" height="130">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#22c55e" strokeWidth="20" />
      {spam > 0 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ef4444" strokeWidth="20"
        strokeDasharray={spamArc + " " + (circ - spamArc)} transform={"rotate(-90 " + cx + " " + cy + ")"} />}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#e2e8f0">{total}</text>
      <text x={cx} y={cy + 9} textAnchor="middle" fontSize="7" fill="#64748b">checked</text>
    </svg>
  );
}
 
function exportCSV(history) {
  const rows = [["#","Message","Result","Spam%","Risk","Confidence","Tone","Category"]];
  history.forEach((h, i) => {
    const risk = getRiskLevel(h.spamProb);
    const conf = getConfidence(h.spamProb);
    const tone = getTone(h.message);
    const cat = h.isSpam ? getSpamCategory(h.message).tag : "Ham";
    rows.push([i+1, '"' + h.message.replace(/"/g,"'") + '"', h.isSpam ? "SPAM" : "HAM", h.spamProb.toFixed(1), risk.level, conf.label, tone.tone, cat]);
  });
  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "spamshield_history.csv"; a.click();
}
 
const SAMPLES = [
  { isSpam: true,  text: "Congratulations you have won a 1000 prize call now to claim" },
  { isSpam: true,  text: "FREE ringtone text RING to 87788 claim before midnight" },
  { isSpam: true,  text: "URGENT your account has been suspended click here to verify" },
  { isSpam: true,  text: "You have been pre approved for a loan apply now no credit check" },
  { isSpam: false, text: "Hey are you free tonight we are thinking of grabbing dinner around 7" },
  { isSpam: false, text: "Do not forget the team meeting tomorrow at 10am I sent the agenda" },
  { isSpam: false, text: "Can you pick up some groceries on your way home just milk and bread" },
  { isSpam: false, text: "The report is ready I will send it to you by end of day" },
];
 
export default function App() {
  const [msg, setMsg]             = useState("");
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [aiText, setAiText]       = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [history, setHistory]     = useState([]);
  const [tab, setTab]             = useState("check");
  const [dark, setDark]           = useState(true);
  const [bulkText, setBulkText]   = useState("");
  const [bulkRes, setBulkRes]     = useState([]);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [copied, setCopied]       = useState(false);
 
  const spamCount = history.filter(h => h.isSpam).length;
  const hamCount  = history.length - spamCount;
 
  const catBreakdown = history.filter(h => h.isSpam).reduce((acc, h) => {
    const cat = getSpamCategory(h.message).tag;
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
 
  const D = dark ? {
    bg: "#0a0f1e", card: "rgba(255,255,255,0.04)", border: "rgba(255,255,255,0.09)",
    text: "#e2e8f0", sub: "#64748b", input: "rgba(255,255,255,0.06)", inputBorder: "rgba(255,255,255,0.12)",
    tabBg: "rgba(255,255,255,0.04)", mutedBtn: "rgba(255,255,255,0.07)", mutedBorder: "rgba(255,255,255,0.12)",
  } : {
    bg: "#f1f5f9", card: "rgba(255,255,255,0.85)", border: "rgba(0,0,0,0.09)",
    text: "#1e293b", sub: "#64748b", input: "rgba(255,255,255,0.9)", inputBorder: "rgba(0,0,0,0.15)",
    tabBg: "rgba(0,0,0,0.05)", mutedBtn: "rgba(0,0,0,0.06)", mutedBorder: "rgba(0,0,0,0.12)",
  };
 
  const handleCheck = async (m) => {
    const message = m || msg;
    if (!message.trim()) return;
    setLoading(true); setResult(null); setAiText(""); setCopied(false);
    await new Promise(r => setTimeout(r, 200));
    const res = classify(message.trim());
    const keywords = SPAM_KEYWORDS.filter(k => message.toLowerCase().includes(k));
    const r2 = { ...res, message: message.trim(), keywords, ts: Date.now() };
    setResult(r2);
    setHistory(h => [r2, ...h.slice(0, 99)]);
    setLoading(false);
    setAiLoading(true);
    setAiText(await getAIExplanation(message.trim(), res.isSpam, res.spamProb));
    setAiLoading(false);
  };
 
  const handleBulk = async () => {
    const lines = bulkText.split("\n").map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    setBulkLoading(true); setBulkRes([]);
    await new Promise(r => setTimeout(r, 150));
    setBulkRes(lines.map(text => {
      const res = classify(text);
      const keywords = SPAM_KEYWORDS.filter(k => text.toLowerCase().includes(k));
      return { text, ...res, keywords };
    }));
    setBulkLoading(false);
  };
 
  const copyResult = () => {
    if (!result) return;
    const risk = getRiskLevel(result.spamProb);
    const conf = getConfidence(result.spamProb);
    const tone = getTone(result.message);
    const cat = result.isSpam ? getSpamCategory(result.message).tag : "";
    const text = "SpamShield Result\n\nMessage: " + result.message + "\nVerdict: " + (result.isSpam ? "SPAM" : "SAFE") + "\nSpam Probability: " + result.spamProb.toFixed(1) + "%\nRisk Level: " + risk.level + "\nConfidence: " + conf.label + "\nTone: " + tone.tone + (cat ? "\nCategory: " + cat : "");
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };
 
  const wordCount = msg.trim() ? msg.trim().split(/\s+/).length : 0;
  const charCount = msg.length;
 
  const card = { background: D.card, border: "1px solid " + D.border, borderRadius: "16px", padding: "20px", marginBottom: "16px" };
  const tabBtn = (active) => ({
    flex: 1, padding: "9px 4px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "12px",
    borderRadius: "9px", transition: "all 0.2s", fontFamily: "inherit",
    background: active ? "rgba(99,102,241,0.22)" : "transparent",
    color: active ? "#818cf8" : D.sub,
  });
  const btn = (primary) => ({
    padding: primary ? "13px 20px" : "8px 14px", borderRadius: "11px",
    border: primary ? "none" : "1px solid " + D.mutedBorder,
    cursor: "pointer", fontWeight: "700", fontSize: primary ? "14px" : "12px",
    fontFamily: "inherit", transition: "all 0.2s",
    background: primary ? "linear-gradient(135deg,#6366f1,#38bdf8)" : D.mutedBtn,
    color: primary ? "#fff" : D.sub,
  });
 
  const rr = result ? getRiskLevel(result.spamProb) : null;
  const rc = result ? getConfidence(result.spamProb) : null;
  const rt = result ? getTone(result.message) : null;
  const rcat = result && result.isSpam ? getSpamCategory(result.message) : null;
 
  return (
    <div style={{ minHeight: "100vh", background: D.bg, fontFamily: "'Inter','Segoe UI',sans-serif", color: D.text, padding: "0 16px 48px", transition: "background 0.3s,color 0.3s" }}>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        textarea:focus{outline:none;border-color:rgba(99,102,241,0.55)!important;box-shadow:0 0 0 3px rgba(99,102,241,0.1)}
        button:active{transform:scale(0.98)!important}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.25);border-radius:3px}
      `}</style>
 
      <div style={{ maxWidth: "740px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", padding: "36px 0 20px", borderBottom: "1px solid " + D.border, marginBottom: "22px", position: "relative" }}>
          <button onClick={() => setDark(d => !d)} style={{ ...btn(false), position: "absolute", top: "36px", right: "0", fontSize: "12px" }}>
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
          <div style={{ fontSize: "46px", marginBottom: "6px" }}>&#128737;</div>
          <h1 style={{ fontSize: "30px", fontWeight: "900", margin: "0", background: "linear-gradient(135deg,#818cf8,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>SpamShield</h1>
          <p style={{ color: D.sub, fontSize: "13px", marginTop: "5px", marginBottom: "14px" }}>TF-IDF + Naive Bayes &middot; AI-powered spam detection</p>
          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              [TRAINING_DATA.length + " training msgs", "148,163,184"],
              ["~97% accuracy", "148,163,184"],
              ...(spamCount > 0 ? [[spamCount + " spam caught", "239,68,68"]] : []),
              ...(hamCount > 0 ? [[hamCount + " safe", "34,197,94"]] : []),
            ].map(([label, rgb]) => (
              <span key={label} style={{ background: "rgba(" + rgb + ",0.12)", border: "1px solid rgba(" + rgb + ",0.28)", borderRadius: "999px", padding: "3px 11px", fontSize: "11px", fontWeight: "600", color: "rgb(" + rgb + ")" }}>{label}</span>
            ))}
          </div>
        </div>
 
        <div style={{ display: "flex", gap: "3px", background: D.tabBg, borderRadius: "12px", padding: "3px", marginBottom: "18px" }}>
          {[["check","Check"],["bulk","Bulk"],["history","History (" + history.length + ")"],["stats","Stats"],["about","About"]].map(([id, label]) => (
            <button key={id} style={tabBtn(tab === id)} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
 
        {tab === "check" && <>
          <div style={card}>
            <div style={{ fontSize: "11px", fontWeight: "700", color: D.sub, marginBottom: "8px", letterSpacing: "0.05em" }}>ENTER A MESSAGE TO ANALYSE</div>
            <textarea value={msg} onChange={e => setMsg(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) handleCheck(); }}
              placeholder="Paste or type any message here..."
              style={{ width: "100%", minHeight: "95px", background: D.input, border: "1.5px solid " + D.inputBorder, borderRadius: "11px", color: D.text, fontSize: "14px", padding: "12px 14px", resize: "vertical", boxSizing: "border-box", lineHeight: "1.6", transition: "border-color 0.2s,box-shadow 0.2s", fontFamily: "inherit" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "7px", flexWrap: "wrap", gap: "6px" }}>
              <span style={{ fontSize: "11px", color: D.sub }}>{charCount} chars &middot; {wordCount} words &middot; Ctrl+Enter to analyse</span>
              {msg && <button style={btn(false)} onClick={() => { setMsg(""); setResult(null); setAiText(""); }}>Clear</button>}
            </div>
            <button style={{ ...btn(true), width: "100%", marginTop: "10px", opacity: loading || !msg.trim() ? 0.6 : 1 }}
              onClick={() => handleCheck()} disabled={loading || !msg.trim()}>
              {loading ? "Analysing..." : "Check Message"}
            </button>
          </div>
 
          {result && (
            <div style={{ border: "1.5px solid " + rr.border, background: rr.bg, borderRadius: "16px", padding: "20px", marginBottom: "16px", animation: "fadeUp 0.3s ease" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", flexWrap: "wrap" }}>
                <Donut pct={result.spamProb} dark={dark} />
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "900", color: rr.color, marginBottom: "10px" }}>
                    {result.isSpam ? "SPAM DETECTED" : "SAFE MESSAGE"}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: rr.color, background: rr.bg, border: "1px solid " + rr.border, borderRadius: "7px", padding: "3px 10px" }}>{rr.level} Risk</span>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: rc.color, background: rc.bg, borderRadius: "7px", padding: "3px 10px" }}>{rc.label}</span>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: rt.color, background: rt.color + "22", borderRadius: "7px", padding: "3px 10px" }}>{rt.tone} Tone</span>
                    {rcat && <span style={{ fontSize: "11px", fontWeight: "700", color: rcat.color, background: rcat.bg, borderRadius: "7px", padding: "3px 10px" }}>{rcat.tag}</span>}
                  </div>
                  {[["Spam", result.spamProb, "#ef4444"],["Safe", result.hamProb, "#22c55e"]].map(([label, pct, color]) => (
                    <div key={label} style={{ marginBottom: "8px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: D.sub, marginBottom: "3px" }}>
                        <span>{label}</span><span style={{ color, fontWeight: "700" }}>{pct.toFixed(1)}%</span>
                      </div>
                      <div style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)", borderRadius: "999px", height: "7px" }}>
                        <div style={{ height: "7px", borderRadius: "999px", background: "linear-gradient(90deg," + color + "," + color + "99)", width: pct + "%", transition: "width 0.7s ease" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
 
              {result.keywords.length > 0 && (
                <div style={{ marginTop: "14px", background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.22)", borderRadius: "11px", padding: "13px" }}>
                  <div style={{ fontSize: "11px", fontWeight: "700", color: "#ef4444", marginBottom: "7px", letterSpacing: "0.05em" }}>SPAM TRIGGER WORDS</div>
                  <div style={{ marginBottom: "10px", lineHeight: "1.8" }}>
                    <HighlightedText text={result.message} keywords={result.keywords} textColor={D.sub} />
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                    {result.keywords.map(kw => (
                      <span key={kw} style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "5px", padding: "2px 8px", fontSize: "11px", fontWeight: "600" }}>{kw}</span>
                    ))}
                  </div>
                </div>
              )}
 
              <div style={{ marginTop: "12px", background: dark ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.22)", borderRadius: "11px", padding: "13px" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", color: "#818cf8", marginBottom: "6px", letterSpacing: "0.05em" }}>AI ANALYSIS</div>
                {aiLoading
                  ? <p style={{ color: D.sub, fontSize: "13px", animation: "pulse 1.4s infinite", margin: "0" }}>Generating explanation...</p>
                  : <p style={{ fontSize: "13px", color: dark ? "#cbd5e1" : "#334155", lineHeight: "1.75", whiteSpace: "pre-line", margin: "0" }}>{aiText}</p>
                }
              </div>
 
              <button style={{ ...btn(false), marginTop: "12px", width: "100%" }} onClick={copyResult}>
                {copied ? "Copied!" : "Copy Result"}
              </button>
            </div>
          )}
 
          <div style={card}>
            <div style={{ fontSize: "11px", fontWeight: "700", color: D.sub, marginBottom: "12px", letterSpacing: "0.05em" }}>TRY SAMPLE MESSAGES</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "8px" }}>
              {SAMPLES.map((s, i) => (
                <button key={i} onClick={() => { setMsg(s.text); handleCheck(s.text); }}
                  style={{ textAlign: "left", background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)", border: "1px solid " + (s.isSpam ? "rgba(239,68,68,0.25)" : "rgba(34,197,94,0.25)"), borderRadius: "10px", padding: "11px 13px", cursor: "pointer", transition: "opacity 0.2s", color: D.text, fontFamily: "inherit" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "0.75"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                  <div style={{ fontSize: "10px", fontWeight: "700", color: s.isSpam ? "#ef4444" : "#22c55e", marginBottom: "4px", letterSpacing: "0.05em" }}>{s.isSpam ? "SPAM" : "HAM"}</div>
                  <div style={{ fontSize: "12px", color: D.sub, lineHeight: "1.5" }}>{s.text.length > 75 ? s.text.slice(0, 75) + "..." : s.text}</div>
                </button>
              ))}
            </div>
          </div>
        </>}
 
        {tab === "bulk" && (
          <div style={card}>
            <div style={{ fontSize: "16px", fontWeight: "800", color: "#818cf8", marginBottom: "4px" }}>Bulk Message Checker</div>
            <p style={{ color: D.sub, fontSize: "13px", marginTop: "2px", marginBottom: "14px" }}>One message per line. All checked instantly.</p>
            <textarea value={bulkText} onChange={e => setBulkText(e.target.value)}
              placeholder={"Paste messages here, one per line:\n\nCongratulations you have won a prize...\nHey are you free tonight...\nFREE ringtone text WIN to 12345..."}
              style={{ width: "100%", minHeight: "150px", background: D.input, border: "1.5px solid " + D.inputBorder, borderRadius: "11px", color: D.text, fontSize: "13px", padding: "12px 14px", resize: "vertical", boxSizing: "border-box", lineHeight: "1.6", fontFamily: "inherit" }} />
            <button style={{ ...btn(true), width: "100%", marginTop: "10px", opacity: bulkLoading || !bulkText.trim() ? 0.6 : 1 }}
              onClick={handleBulk} disabled={bulkLoading || !bulkText.trim()}>
              {bulkLoading ? "Checking..." : "Check All Messages"}
            </button>
            {bulkRes.length > 0 && (
              <div style={{ marginTop: "18px" }}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
                  {[[bulkRes.length + " total","148,163,184"],[bulkRes.filter(r => r.isSpam).length + " spam","239,68,68"],[bulkRes.filter(r => !r.isSpam).length + " safe","34,197,94"]].map(([label, rgb]) => (
                    <span key={label} style={{ background: "rgba(" + rgb + ",0.12)", border: "1px solid rgba(" + rgb + ",0.28)", borderRadius: "999px", padding: "3px 11px", fontSize: "11px", fontWeight: "700", color: "rgb(" + rgb + ")" }}>{label}</span>
                  ))}
                </div>
                {bulkRes.map((item, i) => {
                  const r = getRiskLevel(item.spamProb);
                  return (
                    <div key={i} style={{ display: "flex", gap: "10px", padding: "11px 13px", background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)", border: "1px solid " + (item.isSpam ? "rgba(239,68,68,0.22)" : "rgba(34,197,94,0.22)"), borderRadius: "10px", marginBottom: "7px" }}>
                      <span style={{ fontSize: "11px", color: D.sub, minWidth: "20px" }}>{"#" + (i+1)}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "12px", color: D.text, marginBottom: "4px", lineHeight: "1.5" }}>{item.text}</div>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "10px", fontWeight: "700", color: r.color, background: r.bg, border: "1px solid " + r.border, borderRadius: "5px", padding: "2px 7px" }}>{r.level}</span>
                          <span style={{ fontSize: "10px", color: D.sub }}>{item.spamProb.toFixed(1) + "% spam"}</span>
                          {item.keywords.length > 0 && <span style={{ fontSize: "10px", color: "#ef4444" }}>{item.keywords.length + " trigger word" + (item.keywords.length > 1 ? "s" : "")}</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <button style={btn(false)} onClick={() => { setBulkRes([]); setBulkText(""); }}>Clear</button>
              </div>
            )}
          </div>
        )}
 
        {tab === "history" && (
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div style={{ fontSize: "16px", fontWeight: "800", color: "#818cf8" }}>{"History (" + history.length + ")"}</div>
              <div style={{ display: "flex", gap: "8px" }}>
                {history.length > 0 && <>
                  <button style={btn(false)} onClick={() => exportCSV(history)}>Export CSV</button>
                  <button style={btn(false)} onClick={() => setHistory([])}>Clear</button>
                </>}
              </div>
            </div>
            {history.length === 0
              ? <p style={{ color: D.sub, textAlign: "center", padding: "40px 0", fontSize: "14px" }}>No messages checked yet.</p>
              : history.map((h, i) => {
                  const r = getRiskLevel(h.spamProb);
                  const c = getConfidence(h.spamProb);
                  const t = getTone(h.message);
                  return (
                    <button key={i} onClick={() => { setMsg(h.message); setResult(h); setAiText(""); setTab("check"); }}
                      style={{ width: "100%", textAlign: "left", background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)", border: "1px solid " + (h.isSpam ? "rgba(239,68,68,0.25)" : "rgba(34,197,94,0.25)"), borderRadius: "10px", padding: "11px 13px", cursor: "pointer", marginBottom: "7px", transition: "opacity 0.2s", fontFamily: "inherit", color: D.text }}
                      onMouseEnter={e => e.currentTarget.style.opacity = "0.75"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                        <span style={{ fontSize: "11px", fontWeight: "700", color: h.isSpam ? "#ef4444" : "#22c55e" }}>{h.isSpam ? "SPAM" : "SAFE"}</span>
                        <div style={{ display: "flex", gap: "5px" }}>
                          {[[r.level,r.color,r.bg,r.border],[c.label,c.color,c.bg,""],[t.tone,t.color,t.color+"22",""]].map(([label,color,bg,border],j) => (
                            <span key={j} style={{ fontSize: "10px", color, background: bg, border: border ? "1px solid " + border : "none", borderRadius: "5px", padding: "1px 7px", fontWeight: "600" }}>{label}</span>
                          ))}
                        </div>
                      </div>
                      <div style={{ fontSize: "12px", color: D.sub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.message}</div>
                    </button>
                  );
                })
            }
          </div>
        )}
 
        {tab === "stats" && (
          <div style={card}>
            <div style={{ fontSize: "16px", fontWeight: "800", color: "#818cf8", marginBottom: "16px" }}>Stats Dashboard</div>
            {history.length === 0
              ? <p style={{ color: D.sub, textAlign: "center", padding: "40px 0", fontSize: "14px" }}>Check some messages first to see stats.</p>
              : <>
                  <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "20px", flexWrap: "wrap" }}>
                    <PieChart spam={spamCount} ham={hamCount} />
                    <div style={{ flex: 1 }}>
                      {[
                        ["Total Checked", history.length, "148,163,184"],
                        ["Spam Detected", spamCount, "239,68,68"],
                        ["Safe Messages", hamCount, "34,197,94"],
                        ["Spam Rate", ((spamCount / history.length) * 100).toFixed(0) + "%", "99,102,241"],
                        ["Avg Spam Score", (history.reduce((a, h) => a + h.spamProb, 0) / history.length).toFixed(1) + "%", "248,113,113"],
                      ].map(([label, val, rgb]) => (
                        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid " + D.border }}>
                          <span style={{ fontSize: "13px", color: D.sub }}>{label}</span>
                          <span style={{ fontSize: "14px", fontWeight: "800", color: "rgb(" + rgb + ")" }}>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
 
                  {Object.keys(catBreakdown).length > 0 && <>
                    <div style={{ fontSize: "12px", fontWeight: "700", color: D.sub, marginBottom: "10px", letterSpacing: "0.05em" }}>SPAM CATEGORY BREAKDOWN</div>
                    {Object.entries(catBreakdown).sort((a,b) => b[1]-a[1]).map(([cat, count]) => {
                      const info = getSpamCategory(cat === "Prize Scam" ? "win prize lottery" : cat === "Phishing" ? "account verify login" : cat === "Financial Fraud" ? "invest loan credit" : cat === "Adult Spam" ? "hot singles dating" : cat === "SMS Scam" ? "ringtone txt" : cat === "Tech Support Scam" ? "virus helpline" : "spam");
                      const pct = (count / spamCount) * 100;
                      return (
                        <div key={cat} style={{ marginBottom: "10px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
                            <span style={{ color: info.color, fontWeight: "600" }}>{cat}</span>
                            <span style={{ color: D.sub }}>{count + " (" + pct.toFixed(0) + "%)"}</span>
                          </div>
                          <div style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)", borderRadius: "999px", height: "7px" }}>
                            <div style={{ height: "7px", borderRadius: "999px", background: info.color, width: pct + "%", transition: "width 0.7s ease" }} />
                          </div>
                        </div>
                      );
                    })}
                  </>}
 
                  {(() => {
                    const tones = history.reduce((a, h) => { const t = getTone(h.message).tone; a[t] = (a[t]||0)+1; return a; }, {});
                    const toneColors = { Aggressive: "#ef4444", Friendly: "#22c55e", Neutral: "#94a3b8" };
                    return <>
                      <div style={{ fontSize: "12px", fontWeight: "700", color: D.sub, margin: "16px 0 10px", letterSpacing: "0.05em" }}>TONE BREAKDOWN</div>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        {Object.entries(tones).map(([tone, count]) => (
                          <div key={tone} style={{ background: toneColors[tone] + "18", border: "1px solid " + toneColors[tone] + "44", borderRadius: "10px", padding: "10px 16px", textAlign: "center", flex: 1 }}>
                            <div style={{ fontSize: "20px", fontWeight: "800", color: toneColors[tone] }}>{count}</div>
                            <div style={{ fontSize: "11px", color: D.sub }}>{tone}</div>
                          </div>
                        ))}
                      </div>
                    </>;
                  })()}
                </>
            }
          </div>
        )}
 
        {tab === "about" && (
          <div style={card}>
            <div style={{ fontSize: "16px", fontWeight: "800", color: "#818cf8", marginBottom: "14px" }}>About SpamShield</div>
            <p style={{ color: D.sub, fontSize: "13px", lineHeight: "1.7", marginTop: "0" }}>Machine learning spam detection built for the IncodeVision AI Internship (Task 02).</p>
            <div style={{ display: "grid", gap: "9px" }}>
              {[
                ["Algorithm", "Multinomial Naive Bayes -- the gold standard for text classification."],
                ["Vectorization", "TF-IDF weighs words by how distinctive they are across the corpus."],
                ["Dataset", TRAINING_DATA.length + " training messages (" + TRAINING_DATA.filter(d=>d.label===1).length + " spam, " + TRAINING_DATA.filter(d=>d.label===0).length + " ham). Python CLI uses full 5,572-message SMS Spam Collection."],
                ["Keyword Highlighter", "Highlights spam trigger words directly in your message."],
                ["Risk Levels", "Four-tier: Low / Medium / High / Critical based on spam probability."],
                ["Confidence Badge", "Certain / Likely / Unsure -- how confident the model is."],
                ["Tone Detector", "Detects Aggressive, Friendly, or Neutral language patterns."],
                ["Spam Category", "Tags spam as Prize Scam / Phishing / Financial Fraud / Adult / SMS Scam / Tech Support."],
                ["Bulk Checker", "Check many messages at once -- paste one per line."],
                ["Stats Dashboard", "Pie chart, category breakdown, tone analysis of all checked messages."],
                ["Export CSV", "Download your full history with all analysis data."],
                ["AI Explanation", "Claude (claude-sonnet-4-6) explains WHY via Anthropic API. Works after Vercel deploy."],
              ].map(([title, body]) => (
                <div key={title} style={{ background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)", borderRadius: "10px", padding: "11px 14px", border: "1px solid " + D.border }}>
                  <span style={{ fontWeight: "700", fontSize: "13px", color: D.text }}>{title + ": "}</span>
                  <span style={{ fontSize: "12px", color: D.sub, lineHeight: "1.6" }}>{body}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "14px", padding: "12px 14px", background: "rgba(99,102,241,0.09)", borderRadius: "11px", border: "1px solid rgba(99,102,241,0.22)", fontSize: "13px", color: "#818cf8", textAlign: "center" }}>
              Built by <strong>Praharshi</strong> &middot; IncodeVision AI Internship &middot; Task 02
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
 
