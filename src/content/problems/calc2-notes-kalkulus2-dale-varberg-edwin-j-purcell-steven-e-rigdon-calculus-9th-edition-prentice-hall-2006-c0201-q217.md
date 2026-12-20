---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 40
question_label: "Sample Test 40"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q217.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A long sheet of metal, 16 inches wide, is to be turned up at both sides to make a horizontal gutter with vertical sides. How many inches should be turned up at each side for maximum carrying capacity?

## Hint

The cross-section is a rectangle of width $16 - 2x$ and height $x$; maximize $x(16 - 2x)$.

## Solution

Let $x$ be the height of each turned-up side. The cross-section is a rectangle of width $16 - 2x$ and height $x$, so the capacity is proportional to
$$A(x) = x(16 - 2x) = 16x - 2x^2, \quad 0 \le x \le 8.$$
$$A'(x) = 16 - 4x = 0 \Rightarrow x = 4.$$
Since $A''(x) = -4 < 0$, this is the maximum. So $\boxed{x = 4 \text{ inches}}$ should be turned up on each side (the cross-section is then $8 \times 4 = 32$ in$^2$).
