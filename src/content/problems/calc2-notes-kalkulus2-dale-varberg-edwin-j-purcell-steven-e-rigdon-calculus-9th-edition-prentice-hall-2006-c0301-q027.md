---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, find the length of the indicated curve.

$y = \frac{2}{3}(x^2 + 1)^{3/2}$ between $x = 1$ and $x = 2$.

## Hint

Compute $y'$, then simplify $1 + (y')^2$ before integrating. It becomes a perfect square.

## Solution

By the chain rule,

$$y' = \frac{2}{3}\cdot\frac{3}{2}(x^2+1)^{1/2}\cdot 2x = 2x\sqrt{x^2+1},$$

so $(y')^2 = 4x^2(x^2+1)$ and

$$1 + (y')^2 = 4x^4 + 4x^2 + 1 = (2x^2 + 1)^2.$$

Therefore

$$L = \int_1^2 (2x^2 + 1)\,dx = \left[\frac{2x^3}{3} + x\right]_1^2 = \left(\frac{16}{3} + 2\right) - \left(\frac{2}{3} + 1\right) = \frac{22}{3} - \frac{5}{3} = \frac{17}{3}.$$

\boxed{\frac{17}{3}}
