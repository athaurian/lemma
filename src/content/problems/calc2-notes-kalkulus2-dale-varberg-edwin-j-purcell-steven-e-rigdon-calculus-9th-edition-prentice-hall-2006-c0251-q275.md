---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q275"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 32
question_label: "Sample Test 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q275.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Approximate $\displaystyle\int_1^2 \frac{1}{1 + x^4}\,dx$ using left, right, and midpoint Riemann sums with $n = 8$.

## Hint

With $n = 8$, $\Delta x = \frac18$. Evaluate $1/(1+x^4)$ at left endpoints, right endpoints and midpoints.

## Solution

Here $\Delta x = \frac{1}{8}$ and the endpoints are $1, \frac98, \ldots, 2$. Evaluating $f(x) = \frac{1}{1+x^4}$ at the appropriate points:
$$
\begin{gathered}
L_8 = \sum_{i=0}^{7} f(x_i)\,\Delta x \approx 0.2318884, \\
R_8 = \sum_{i=1}^{8} f(x_i)\,\Delta x \approx 0.1767413, \\
M_8 = \sum_{i=0}^{7} f\left(\tfrac{x_i + x_{i+1}}{2}\right)\Delta x \approx 0.2025738.
\end{gathered}
$$
For comparison, the exact value is $\approx 0.2031547$. The midpoint sum is the most accurate of the three.
