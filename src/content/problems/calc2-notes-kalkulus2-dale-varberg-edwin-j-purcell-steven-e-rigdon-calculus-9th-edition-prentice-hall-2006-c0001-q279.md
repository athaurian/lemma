---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q279"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q279.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Find the distance between the points on the circle $x^2 + 2x + y^2 - 2y = 20$ with the $x$-coordinates $-2$ and $2$. How many such distances are there?

## Hint

Solve for $y$ at each $x$-value first, then square the distance formula to keep the algebra exact.

## Solution

At $x = -2$: $4 - 4 + y^2 - 2y = 20$, so $y^2 - 2y - 20 = 0$ and $y = 1 \pm \sqrt{21}$. At $x = 2$: $4 + 4 + y^2 - 2y = 20$, so $y^2 - 2y - 12 = 0$ and $y = 1 \pm \sqrt{13}$.

Every pairing has horizontal separation $\Delta x = 4$, so the squared distance is $16 + (\Delta y)^2$. With $(\Delta y)^2 = (\sqrt{21} \mp \sqrt{13})^2 = 34 \mp 2\sqrt{273}$, the possible squared distances are
$$16 + 34 \mp 2\sqrt{273} = 50 \mp 2\sqrt{273},$$
giving the distances $\sqrt{50 - 2\sqrt{273}} \approx 4.12$ and $\sqrt{50 + 2\sqrt{273}} \approx 9.11$. There are two distinct distances, each occurring twice (four pairings in total). The circle is $(x + 1)^2 + (y - 1)^2 = 22$.
