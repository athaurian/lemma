---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q300"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q300.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Find the length of the curve $y = x^2/4 - \ln\sqrt{x}$, $1 \le x \le 2$.

## Hint

Use $L = \int_a^b\sqrt{1 + (y')^2}\,dx$ and simplify the radicand into a perfect square.

## Solution

First, $y = \frac{x^2}{4} - \frac{1}{2}\ln x$, so
$$y' = \frac{x}{2} - \frac{1}{2x} = \frac{x^2 - 1}{2x}.$$

Then
$$1 + (y')^2 = 1 + \frac{(x^2 - 1)^2}{4x^2} = \frac{4x^2 + x^4 - 2x^2 + 1}{4x^2} = \frac{x^4 + 2x^2 + 1}{4x^2} = \frac{(x^2 + 1)^2}{4x^2}.$$

Since $x > 0$, $\sqrt{1 + (y')^2} = \frac{x^2 + 1}{2x} = \frac{x}{2} + \frac{1}{2x}$. Therefore
$$L = \int_1^2\left(\frac{x}{2} + \frac{1}{2x}\right)dx = \left[\frac{x^2}{4} + \frac{1}{2}\ln x\right]_1^2 = \left(1 + \frac{1}{2}\ln 2\right) - \frac{1}{4} = \frac{3}{4} + \frac{1}{2}\ln 2.$$

$$\boxed{L = \frac{3}{4} + \frac{1}{2}\ln 2}$$
