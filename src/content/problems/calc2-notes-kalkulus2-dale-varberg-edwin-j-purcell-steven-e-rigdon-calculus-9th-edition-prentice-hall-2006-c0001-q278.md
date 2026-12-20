---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q278.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Find the distance between the points on the circle $x^2 + y^2 = 13$ with the $x$-coordinates $-2$ and $2$. How many such distances are there?

## Hint

Each $x$ gives two points. List all four and compare every pairing.

## Solution

On the circle $x^2 + y^2 = 13$, the $x$-coordinate $x = -2$ gives $y^2 = 9$, so $y = \pm 3$, and the same happens at $x = 2$. The four points are $(-2, 3)$, $(-2, -3)$, $(2, 3)$ and $(2, -3)$.

Pairing each point with $x = -2$ against each point with $x = 2$ gives four distances:
$$\sqrt{4^2 + 0^2} = 4, \quad \sqrt{4^2 + 6^2} = \sqrt{52} = 2\sqrt{13},$$
and these two values again, since the sign choices repeat. So there are two distinct distances, $4$ and $2\sqrt{13} \approx 7.21$, each occurring twice (four pairings in total).
