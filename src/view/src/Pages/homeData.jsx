export const demoUser = {
  age: 22,
  email: "toshanyt@gmail.com",
  id: "6b275b27aa8f3753888aac37",
  role: "user",
  userName: "Toshan292004",
}

export const navItems = ["Home", "All Cases", "All Notes", "Flagged", "Trash", "Settings"]

export const tags = ["All", "Contracts", "Evidence", "Drafts", "Court Filings", "Needs Review"]

export const cases = [
  { id: "c1", name: "Sharma v. State", docCount: 14, updatedAt: "Dec 18, 2026" },
  { id: "c2", name: "Apex Lease Review", docCount: 6, updatedAt: "Dec 19, 2026" },
  { id: "c3", name: "Mehta Estate Settlement", docCount: 9, updatedAt: "Dec 15, 2026" },
  { id: "c4", name: "Verma Employment Dispute", docCount: 11, updatedAt: "Dec 12, 2026" },
]

export const documents = [
  { id: "d1", title: "Witness Statement - R. Kapoor", type: "PDF", caseName: "Sharma v. State", tag: "Evidence", status: "Searchable", notes: 4, updatedAt: "Dec 19, 10:42 AM", pinned: true },
  { id: "d2", title: "Lease Agreement - Apex Tower (Draft v3)", type: "DOCX", caseName: "Apex Lease Review", tag: "Drafts", status: "Searchable", notes: 7, updatedAt: "Dec 19, 9:15 AM", pinned: false },
  { id: "d3", title: "Motion to Dismiss", type: "PDF", caseName: "Sharma v. State", tag: "Court Filings", status: "Processing...", notes: 0, updatedAt: "Dec 18, 5:30 PM", pinned: false },
  { id: "d4", title: "Indemnity Clause Redline", type: "DOCX", caseName: "Apex Lease Review", tag: "Contracts", status: "Searchable", notes: 2, updatedAt: "Dec 18, 1:05 PM", pinned: true },
  { id: "d5", title: "Probate Petition - Mehta Estate", type: "PDF", caseName: "Mehta Estate Settlement", tag: "Court Filings", status: "Searchable", notes: 3, updatedAt: "Dec 17, 4:48 PM", pinned: false },
  { id: "d6", title: "Forensic Audit Report 2026", type: "PDF", caseName: "Verma Employment Dispute", tag: "Evidence", status: "Processing...", notes: 0, updatedAt: "Dec 16, 11:20 AM", pinned: false },
  { id: "d7", title: "Settlement Terms Memo", type: "DOCX", caseName: "Verma Employment Dispute", tag: "Needs Review", status: "Searchable", notes: 5, updatedAt: "Dec 15, 3:12 PM", pinned: false },
  { id: "d8", title: "Employment Contract - Verma", type: "PDF", caseName: "Verma Employment Dispute", tag: "Contracts", status: "Searchable", notes: 1, updatedAt: "Dec 14, 9:40 AM", pinned: false },
]

export const notes = [
  { id: "n1", text: "Witness contradicts the timeline in para 7. Check the CCTV log before the hearing.", docTitle: "Witness Statement - R. Kapoor", page: 12, createdAt: "2 hours ago" },
  { id: "n2", text: "Landlord's indemnity cap is missing. Propose a mutual cap at 12 months' rent.", docTitle: "Lease Agreement - Apex Tower (Draft v3)", page: 4, createdAt: "5 hours ago" },
  { id: "n3", text: "Limitation period expired in 2024 per the petition. Flag for the senior partner.", docTitle: "Probate Petition - Mehta Estate", page: 9, createdAt: "Yesterday" },
  { id: "n4", text: "Clause 14.2 conflicts with the non-compete in the original contract.", docTitle: "Employment Contract - Verma", page: 3, createdAt: "Yesterday" },
  { id: "n5", text: "Settlement offer excludes bonus arrears. Confirm with client before responding.", docTitle: "Settlement Terms Memo", page: 2, createdAt: "Dec 15" },
]