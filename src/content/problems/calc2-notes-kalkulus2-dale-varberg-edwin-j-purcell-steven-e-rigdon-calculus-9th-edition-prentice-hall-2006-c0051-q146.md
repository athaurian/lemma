---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q146.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to \pi}\dfrac{2x^2 - 6x\pi + 4\pi^2}{x^2 - \pi^2}$

## Hint

Both quadratics factor with $x - \pi$: $2x^2 - 6\pi x + 4\pi^2 = 2(x - \pi)(x - 2\pi)$ and $x^2 - \pi^2 = (x - \pi)(x + \pi)$.

## Solution

$\dfrac{2(x - \pi)(x - 2\pi)}{(x - \pi)(x + \pi)} = \dfrac{2(x - 2\pi)}{x + \pi}$ for $x \ne \pi$, so the limit is $\dfrac{2(-\pi)}{2\pi} = -1$.
