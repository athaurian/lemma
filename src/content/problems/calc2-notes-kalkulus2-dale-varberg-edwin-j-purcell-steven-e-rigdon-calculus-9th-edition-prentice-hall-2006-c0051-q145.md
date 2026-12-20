---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q145"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q145.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to 1}\dfrac{x^2 + ux - x - u}{x^2 + 2x - 3}$

## Hint

Group the numerator as $x(x + u) - (x + u)$ and factor the denominator.

## Solution

$\dfrac{x^2 + ux - x - u}{x^2 + 2x - 3} = \dfrac{(x - 1)(x + u)}{(x - 1)(x + 3)} = \dfrac{x + u}{x + 3}$ for $x \ne 1$, so the limit as $x\to 1$ is $\dfrac{1 + u}{4}$.
