---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q214"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q214.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of the arc of the curve $y = x^3/3 + 1/(4x)$ from $x = 1$ to $x = 3$.

## Hint

Compute $1 + (y')^2$ and look for a perfect square.

## Solution

$$y' = x^2 - \frac{1}{4x^2}, \qquad 1 + (y')^2 = 1 + x^4 - \frac{1}{2} + \frac{1}{16x^4} = x^4 + \frac{1}{2} + \frac{1}{16x^4} = \left(x^2 + \frac{1}{4x^2}\right)^2.$$

Hence

$$L = \int_1^3 \left(x^2 + \frac{1}{4x^2}\right) dx = \left[\frac{x^3}{3} - \frac{1}{4x}\right]_1^3 = \left(9 - \frac{1}{12}\right) - \left(\frac{1}{3} - \frac{1}{4}\right) = \frac{107}{12} - \frac{1}{12} = \frac{53}{6}.$$

$$\boxed{L = \frac{53}{6}}$$
