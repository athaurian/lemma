---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q282"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q282.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

For $G(y) = 1/(y - 1)$, find each value.

- (a) $G(0)$
- (b) $G(0.999)$
- (c) $G(1.01)$
- (d) $G(y^{2})$
- (e) $G(-x)$
- (f) $G\left(\frac{1}{x^{2}}\right)$

## Hint

Replace $y$ by the given expression in $G(y) = 1/(y - 1)$. Values just below $1$ give large negative outputs, values just above $1$ give large positive outputs.

## Solution

- $G(0) = \frac{1}{0 - 1} = -1$
- $G(0.999) = \frac{1}{0.999 - 1} = \frac{1}{-0.001} = -1000$
- $G(1.01) = \frac{1}{1.01 - 1} = \frac{1}{0.01} = 100$
- $G(y^{2}) = \frac{1}{y^{2} - 1}$
- $G(-x) = \frac{1}{-x - 1} = -\frac{1}{x + 1}$
- $G\left(\frac{1}{x^{2}}\right) = \frac{1}{\frac{1}{x^{2}} - 1} = \frac{1}{\frac{1 - x^{2}}{x^{2}}} = \frac{x^{2}}{1 - x^{2}}$
