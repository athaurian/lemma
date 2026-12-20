---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 76 / book p. 67)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 22"
    id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q112
  - kind: problem
    label: "Problem 24"
    id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q114
has_diagram: false
---

## Problem

Prove that $\lim_{x\to 0} x^4\sin^2(1/x) = 0$. Hint: Use Problems 22 and 24.

## Hint

Bound $x^4\sin^2(1/x)$ between $0$ and $x^4$.

## Solution

Since $0 \le \sin^2(1/x) \le 1$ for $x \ne 0$, $0 \le x^4\sin^2(1/x) \le x^4$. By Problem 22, $\lim_{x\to 0} x^4 = 0$, so the squeeze result of Problem 24 gives $\lim_{x\to 0} x^4\sin^2(1/x) = 0$.
