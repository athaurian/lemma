---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q144.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{u\to 2}\dfrac{u^2 - ux + 2u - 2x}{u^2 - u - 6}$

## Hint

Factor the numerator by grouping, $u(u - x) + 2(u - x)$, and factor the denominator.

## Solution

$\dfrac{u^2 - ux + 2u - 2x}{u^2 - u - 6} = \dfrac{(u + 2)(u - x)}{(u - 3)(u + 2)} = \dfrac{u - x}{u - 3}$ for $u \ne -2$, so the limit as $u\to 2$ is $\dfrac{2 - x}{-1} = x - 2$.
