---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q288"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q288.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $f(x) = 2x^{2} - 1$, find and simplify $[f(a + h) - f(a)]/h$.

## Hint

Expand $f(a + h) = 2(a + h)^{2} - 1$, subtract $f(a)$, then divide by $h$.

## Solution

$$f(a + h) = 2(a + h)^{2} - 1 = 2a^{2} + 4ah + 2h^{2} - 1$$

Subtracting $f(a) = 2a^{2} - 1$ leaves $4ah + 2h^{2}$, so

$$\frac{f(a + h) - f(a)}{h} = \frac{4ah + 2h^{2}}{h} = 4a + 2h$$
