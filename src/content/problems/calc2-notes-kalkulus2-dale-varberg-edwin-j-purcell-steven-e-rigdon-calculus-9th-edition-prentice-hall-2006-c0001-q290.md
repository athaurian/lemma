---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q290.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $g(u) = 3/(u - 2)$, find and simplify $[g(x + h) - g(x)]/h$.

## Hint

Combine the two fractions over the common denominator $(x + h - 2)(x - 2)$.

## Solution

$$g(x + h) - g(x) = \frac{3}{x + h - 2} - \frac{3}{x - 2} = 3\cdot\frac{(x - 2) - (x + h - 2)}{(x + h - 2)(x - 2)} = \frac{-3h}{(x + h - 2)(x - 2)}$$

Dividing by $h$,

$$\frac{g(x + h) - g(x)}{h} = \frac{-3}{(x + h - 2)(x - 2)}$$
