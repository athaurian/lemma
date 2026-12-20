---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q318"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

A cell phone company charges \$0.12 for connecting a call plus \$0.08 per minute or any part thereof (for example, a phone call lasting 2 minutes and 5 seconds costs \$0.12 + 3\times\$0.08). Sketch a graph of the cost of making a call as a function of the length of time $t$ that the call lasts. Discuss the continuity of this function.

## Hint

The cost is constant on each interval $(k, k+1]$ of minutes and jumps by \$0.08 at each integer.

## Solution

The cost is $C(t) = 0.12 + 0.08\lceil t\rceil$ for $t > 0$ (with $\lceil t\rceil$ the least integer $\ge t$). Its graph is a staircase: horizontal on each $(k, k+1]$ at height $0.12 + 0.08(k+1)$, with a jump of \$0.08 at each positive integer $k$. The function is discontinuous at every positive integer (jump discontinuities) and is right-continuous there, and it is continuous on every interval between consecutive integers.
