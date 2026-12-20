---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q53"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "trigonometric-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q53.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 68 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

$\lim_{x\to -1}\dfrac{x^3 - 4x^2 + x + 6}{x + 1}$

## Hint

Since $x = -1$ is a root of the numerator, divide it by $x + 1$ first.

## Solution

$x^3 - 4x^2 + x + 6 = (x + 1)(x^2 - 5x + 6)$, so the fraction equals $x^2 - 5x + 6$ for $x \ne -1$. The limit is $1 + 5 + 6 = 12$.
