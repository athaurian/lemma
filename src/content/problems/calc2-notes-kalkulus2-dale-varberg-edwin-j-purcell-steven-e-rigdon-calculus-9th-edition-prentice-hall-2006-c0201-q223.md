---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q223"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 46
question_label: "Sample Test 46"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q223.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the equations of the tangent lines at the inflection points of the graph of
$$y = x^4 - 6x^3 + 12x^2 - 3x + 1.$$

## Hint

Solve $y'' = 0$, then use point-slope form at each solution.

## Solution

$$y' = 4x^3 - 18x^2 + 24x - 3, \qquad y'' = 12x^2 - 36x + 24 = 12(x-1)(x-2).$$
Inflection candidates $x = 1, 2$ (and $y''$ changes sign at both).
- At $x = 1$: $y = 1 - 6 + 12 - 3 + 1 = 5$ and $y' = 4 - 18 + 24 - 3 = 7$, so the tangent is $y - 5 = 7(x - 1)$, i.e. $\boxed{y = 7x - 2}$.
- At $x = 2$: $y = 16 - 48 + 48 - 6 + 1 = 11$ and $y' = 32 - 72 + 48 - 3 = 5$, so the tangent is $y - 11 = 5(x - 2)$, i.e. $\boxed{y = 5x + 1}$.
