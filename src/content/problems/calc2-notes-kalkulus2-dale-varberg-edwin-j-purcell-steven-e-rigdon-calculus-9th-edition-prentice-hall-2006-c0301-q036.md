---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Use an $x$-integration to find the length of the segment of the line $y = 2x + 3$ between $x = 1$ and $x = 3$. Check by using the distance formula.

## Hint

For a line, $y'$ is constant, so the arc length integral is immediate.

## Solution

Here $y' = 2$, so

$$L = \int_1^3 \sqrt{1 + (y')^2}\,dx = \int_1^3 \sqrt{5}\,dx = 2\sqrt{5}.$$

Check with the distance formula: the endpoints are $(1, 5)$ and $(3, 9)$, so

$$d = \sqrt{(3-1)^2 + (9-5)^2} = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5}.$$

Both methods agree.

\boxed{2\sqrt{5}}
