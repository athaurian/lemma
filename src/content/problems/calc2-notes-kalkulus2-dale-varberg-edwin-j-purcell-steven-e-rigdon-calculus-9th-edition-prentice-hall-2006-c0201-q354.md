---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 36
question_label: "4.2 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q354.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 240)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Many computer algebra systems permit the evaluation of Riemann sums for left end point, right end point, or midpoint evaluations of the function. Using such a system in Problems 35-38, evaluate the 10-subinterval Riemann sums using left end point, right end point, and midpoint evaluations.

$$\int_0^1 \tan x\,dx$$

## Hint

$\Delta x = \frac{b-a}{10}$; use $x_k$ for right, $x_{k-1}$ for left and $\frac{x_{k-1}+x_k}{2}$ for midpoints.

## Solution

With $\Delta x = 0.1$:
$$
\begin{array}{l|l}
\text{Left end points} & L_{10} = 0.53977 \\
\text{Right end points} & R_{10} = 0.69551 \\
\text{Midpoints} & M_{10} = 0.61462
\end{array}
$$
The exact value is $-\ln(\cos 1) \approx 0.61563$.
