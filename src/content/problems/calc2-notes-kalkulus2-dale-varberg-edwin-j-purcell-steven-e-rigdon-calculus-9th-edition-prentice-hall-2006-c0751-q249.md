---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q249"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 15 Differential Equations - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch15-review-sample-test"
question_number: 3
question_label: "Sample Test Problem 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q249.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 796)"
rubric_files: []
has_diagram: false
---

## Problem

$y'' - 3y' + 2y = 0$, $y = 0$, $y' = 3$ when $x = 0$

## Hint

Roots $1$ and $2$, then impose the conditions.

## Solution

The roots are $1$ and $2$, so $y = C_1e^x + C_2e^{2x}$. The conditions give $C_1 + C_2 = 0$ and $C_1 + 2C_2 = 3$, so $C_2 = 3$, $C_1 = -3$ and
$$y = 3e^{2x} - 3e^{x}.$$
