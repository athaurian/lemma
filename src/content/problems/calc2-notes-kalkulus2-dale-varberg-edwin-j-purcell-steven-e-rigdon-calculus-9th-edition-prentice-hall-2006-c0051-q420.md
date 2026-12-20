---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q420"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review (Sample Test Problems)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-st"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q420.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 61 / book p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

Simplify.
(a) $\left(1 + \dfrac{1}{m} + \dfrac{1}{n}\right)\left(1 - \dfrac{1}{m} + \dfrac{1}{n}\right)^{-1}$
(b) $\dfrac{\dfrac{2}{x + 1} - \dfrac{x}{x^2 - x - 2}}{\dfrac{3}{x + 1} - \dfrac{2}{x - 2}}$
(c) $\dfrac{t^3 - 1}{t - 1}$

## Hint

Write each expression over a common denominator before multiplying or dividing.

## Solution

(a) $\dfrac{mn + n + m}{mn}\cdot\dfrac{mn}{mn + m - n} = \dfrac{mn + m + n}{mn + m - n}$.

(b) Since $x^2 - x - 2 = (x - 2)(x + 1)$:
$$\text{numerator} = \frac{2(x - 2) - x}{(x - 2)(x + 1)} = \frac{x - 4}{(x - 2)(x + 1)}, \qquad \text{denominator} = \frac{3(x - 2) - 2(x + 1)}{(x + 1)(x - 2)} = \frac{x - 8}{(x + 1)(x - 2)},$$
so the quotient is $\dfrac{x - 4}{x - 8}$.

(c) $\dfrac{t^3 - 1}{t - 1} = t^2 + t + 1$ for $t \ne 1$.
