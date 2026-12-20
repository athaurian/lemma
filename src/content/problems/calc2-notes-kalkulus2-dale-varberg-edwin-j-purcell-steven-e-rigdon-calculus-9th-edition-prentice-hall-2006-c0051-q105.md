---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 15
question_label: "15"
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
has_diagram: false
---

## Problem

Give an $\varepsilon$-$\delta$ proof of the limit fact
$\lim_{x\to 5}\dfrac{2x^2 - 11x + 5}{x - 5} = 9$.

## Hint

Bound $|f(x) - L|$ by a multiple of $|x - c|$ and choose $\delta$ accordingly. Where a denominator appears, cancel it first or bound it away from $0$.

## Solution

For $x \ne 5$, $2x^2 - 11x + 5 = (2x - 1)(x - 5)$, so the quotient equals $2x - 1$. Given $\varepsilon > 0$, take $\delta = \varepsilon/2$. If $0 < |x - 5| < \delta$, then $|(2x - 1) - 9| = 2|x - 5| < \varepsilon$.
