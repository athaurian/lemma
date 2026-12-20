---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $\lim_{x\to c} f(x) = L \iff \lim_{x\to c}[f(x) - L] = 0$.

## Hint

Note $|(f(x) - L) - 0| = |f(x) - L|$, so the two definitions involve the same quantity.

## Solution

Both statements say: for every $\varepsilon > 0$ there is $\delta > 0$ such that $0 < |x - c| < \delta$ implies $|f(x) - L| < \varepsilon$. Indeed $|(f(x) - L) - 0| = |f(x) - L|$, so each definition is literally the other with $f$ replaced by $f - L$ and the limit $0$ replaced by $L$. Hence they are equivalent.
