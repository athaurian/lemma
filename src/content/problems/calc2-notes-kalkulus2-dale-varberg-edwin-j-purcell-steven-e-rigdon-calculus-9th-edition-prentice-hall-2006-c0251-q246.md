---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q246"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 3
question_label: "Sample Test 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q246.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_1^{\pi} \frac{y^3 - 9y\sin y + 26y^{-1}}{y}\,dy$$

## Hint

Split the fraction into three terms and integrate each.

## Solution

Divide each term by $y$:
$$\int_1^{\pi} \left(y^2 - 9\sin y + \frac{26}{y^2}\right)dy = \left[\frac{y^3}{3} + 9\cos y - \frac{26}{y}\right]_1^{\pi}.$$
At $y = \pi$ this is $\frac{\pi^3}{3} - 9 - \frac{26}{\pi}$, and at $y = 1$ it is $\frac13 + 9\cos 1 - 26$. Subtracting,
$$\boxed{\frac{\pi^3}{3} - \frac13 + 17 - 9\cos 1 - \frac{26}{\pi}} \approx 13.863.$$
