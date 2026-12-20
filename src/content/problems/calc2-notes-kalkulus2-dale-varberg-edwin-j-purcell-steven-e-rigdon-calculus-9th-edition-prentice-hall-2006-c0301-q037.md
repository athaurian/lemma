---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q037.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Use a $y$-integration to find the length of the segment of the line $2y - 2x + 3 = 0$ between $y = 1$ and $y = 3$. Check by using the distance formula.

## Hint

Solve the line for $x$ as a function of $y$ and use $L = \int \sqrt{1 + (dx/dy)^2}\,dy$.

## Solution

From $2y - 2x + 3 = 0$ we get $x = y + \frac{3}{2}$, so $\frac{dx}{dy} = 1$ and

$$L = \int_1^3 \sqrt{1 + 1^2}\,dy = \int_1^3 \sqrt{2}\,dy = 2\sqrt{2}.$$

Check with the distance formula: the endpoints are $(\frac{5}{2}, 1)$ and $(\frac{9}{2}, 3)$, so

$$d = \sqrt{\left(\frac{9}{2}-\frac{5}{2}\right)^2 + (3-1)^2} = \sqrt{4 + 4} = 2\sqrt{2}.$$

Both methods agree.

\boxed{2\sqrt{2}}
