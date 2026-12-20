---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q844"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 44
question_label: "8.2 Exercise 44"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q844.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

44. Find each limit.

(a) $\lim_{x \to 0^+} (1^x + 2^x)^{1/x}$

(b) $\lim_{x \to 0} (1^x + 2^x)^{1/x}$

(c) $\lim_{x \to \infty} (1^x + 2^x)^{1/x}$

(d) $\lim_{x \to -\infty} (1^x + 2^x)^{1/x}$

## Hint

Note $1^x = 1$ and use $2^{1/x}$ as the dominant term: take logarithms in each part.

## Solution

Since $1^x = 1$, set $y = (1 + 2^x)^{1/x}$ and $\ln y = \dfrac{\ln(1 + 2^x)}{x}$.

**(a)** $x \to 0^+$: the base $1 + 2^x \to 2 > 1$ and $\frac{1}{x} \to +\infty$, so $y \to \infty$.

**(b)** $x \to 0$: from the right $y \to \infty$ by (a). From the left, $\frac{1}{x} \to -\infty$ and the base tends to $2$, so $y \to 0$. The two one-sided limits differ, so the two-sided limit does not exist.

**(c)** $x \to \infty$: $\ln y = \ln 2 + \dfrac{\ln(1 + 2^{-x})}{x} \to \ln 2$, so $y \to 2$.

**(d)** $x \to -\infty$: $2^x \to 0$, so $\ln(1 + 2^x) \to 0$ while $x \to -\infty$, hence $\ln y \to 0$ and $y \to 1$.

$$\boxed{\text{(a) } \infty \quad \text{(b) does not exist} \quad \text{(c) } 2 \quad \text{(d) } 1}$$
