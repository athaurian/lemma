---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q226"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 49
question_label: "Sample Test 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q226.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Bisection Method to solve $3x - \cos 2x = 0$ accurate to six decimal places. Use $a_1 = 0$ and $b_1 = 1$.

## Hint

Evaluate $f(x) = 3x - \cos 2x$ at midpoints and keep the sign-changing half.

## Solution

Let $f(x) = 3x - \cos 2x$. Then $f(0) = -1 < 0$ and $f(1) \approx 3.416 > 0$.
$$
\begin{aligned}
[0,1] &\to m = 0.5,\ f \approx 0.960 > 0 \Rightarrow [0, 0.5] \\
&\to m = 0.25,\ f \approx -0.128 < 0 \Rightarrow [0.25, 0.5] \\
&\to m = 0.375,\ f \approx 0.393 > 0 \Rightarrow [0.25, 0.375] \\
&\to m = 0.3125,\ f \approx 0.126 > 0 \Rightarrow [0.25, 0.3125] \\
&\to m = 0.28125,\ f \approx -0.0023 < 0 \Rightarrow [0.28125, 0.3125]
\end{aligned}
$$
Continuing until the bracket width is below $10^{-6}$ gives
$$\boxed{x \approx 0.281785}.$$
