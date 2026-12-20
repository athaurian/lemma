---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q006"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "8.3 Exercise 41"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q006.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

We can use a computer to approximate $\int_1^{\infty} f(x)\,dx$ by taking $b$ very large in $\int_1^b f(x)\,dx$ provided we know that the first integral converges. Calculate $\int_1^{100} (1/x^p)\,dx$ for $p = 2, 1.1, 1.01, 1$, and $0.99$. Note that this gives no hint that the integral $\int_1^{\infty} (1/x^p)\,dx$ converges for $p > 1$ and diverges for $p \le 1$.

## Hint

Use the power rule for $p \neq 1$ and the logarithm for $p = 1$.

## Solution

For $p \neq 1$,

$$\int_1^{100} x^{-p}\,dx = \left[\frac{x^{1-p}}{1-p}\right]_1^{100} = \frac{100^{1-p}-1}{1-p},$$

and for $p = 1$, $\int_1^{100} dx/x = \ln 100$.

| $p$ | $\int_1^{100} x^{-p}\,dx$ |
| --- | --- |
| 2 | $0.99$ |
| 1.1 | $3.69043$ |
| 1.01 | $4.50074$ |
| 1 | $4.60517$ |
| 0.99 | $4.71285$ |

The values vary smoothly across $p = 1$, giving no hint that the integral to infinity converges exactly when $p > 1$. The truncated integral stays finite even for $p \le 1$, it merely grows without bound as $b \to \infty$.
