---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q275"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q275.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 97 / book p. 88)"
rubric_files: []
has_diagram: false
---

## Problem

State whether the indicated function is continuous at $3$. If it is not continuous, tell why.
$h(t) = \dfrac{|\sqrt{(t - 3)^4}|}{t - 3}$

## Hint

Check the three conditions: $f(3)$ is defined, $\lim_{x\to 3} f(x)$ exists, and they are equal.

## Solution

For $t \ne 3$, $h(t) = \dfrac{(t-3)^2}{t-3} = t - 3$, so $\lim_{t\to 3} h(t) = 0$, but $h(3)$ is undefined. Not continuous (removable discontinuity).
