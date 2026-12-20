---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.2, Problem Set 1.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps12"
question_number: 12
question_label: "12"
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
$\lim_{x\to -21}(3x - 1) = -64$.

## Hint

Bound $|f(x) - L|$ by a multiple of $|x - c|$ and choose $\delta$ accordingly. Where a denominator appears, cancel it first or bound it away from $0$.

## Solution

Given $\varepsilon > 0$, take $\delta = \varepsilon/3$. If $0 < |x + 21| < \delta$, then $|(3x - 1) - (-64)| = |3x + 63| = 3|x + 21| < 3\delta = \varepsilon$.
