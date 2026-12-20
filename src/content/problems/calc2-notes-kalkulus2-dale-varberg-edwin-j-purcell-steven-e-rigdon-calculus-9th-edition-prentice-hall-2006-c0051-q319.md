---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 50
question_label: "50"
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

A rental car company charges \$20 for one day, allowing up to 200 miles. For each additional 100 miles, or any fraction thereof, the company charges \$18. Sketch a graph of the cost for renting a car for one day as a function of the miles driven. Discuss the continuity of this function.

## Hint

Up to 200 miles the cost is flat at \$20, then it jumps by \$18 each time the mileage crosses a multiple of 100 beyond 200.

## Solution

The cost is $C(m) = 20$ for $0 \le m \le 200$ and $C(m) = 20 + 18\left\lceil \dfrac{m - 200}{100}\right\rceil$ for $m > 200$. The graph is horizontal up to $200$ miles and then a staircase with jumps of \$18 at $m = 200, 300, 400, \ldots$ The function is discontinuous at those points (jump discontinuities) and is right-continuous there. It is continuous on each interval between consecutive multiples of 100 (starting at 0).
