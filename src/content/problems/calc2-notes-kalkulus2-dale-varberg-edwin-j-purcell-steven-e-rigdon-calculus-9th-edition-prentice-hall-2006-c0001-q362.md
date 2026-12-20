---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q362"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q362.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \dfrac{x}{x - 1}$. Find and simplify each value.

(a) $f(1/x)$
(b) $f(f(x))$
(c) $f(1/f(x))$

## Hint

Substitute carefully and simplify the resulting complex fractions.

## Solution

(a)
$$f(1/x) = \frac{1/x}{1/x - 1} = \frac{1/x}{(1 - x)/x} = \frac{1}{1 - x}, \qquad x \ne 0, \ x \ne 1.$$

(b) With $y = f(x) = \dfrac{x}{x - 1}$ we have $y - 1 = \dfrac{x - (x - 1)}{x - 1} = \dfrac{1}{x - 1}$, so
$$f(f(x)) = \frac{y}{y - 1} = \frac{x}{x - 1} \cdot (x - 1) = x, \qquad x \ne 1.$$

(c) Since $1/f(x) = \dfrac{x - 1}{x}$,
$$f(1/f(x)) = \frac{\dfrac{x - 1}{x}}{\dfrac{x - 1}{x} - 1} = \frac{\dfrac{x - 1}{x}}{-\dfrac{1}{x}} = 1 - x, \qquad x \ne 0, \ x \ne 1.$$
