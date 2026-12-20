---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q063"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 51
question_label: "8.4 Exercise 51"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

(a) Use Example 2 of Section 8.2 to show that for any positive number $n$ there is a number $M$ such that

$$0 < \frac{x^{n-1}}{e^x} \le \frac{1}{x^2} \text{ for } x \ge M.$$

(b) Use part (a) and Problem 46 to show that $\int_1^\infty x^{n-1}e^{-x}\,dx$ converges.

## Hint

$x^{n-1}/e^x \le 1/x^2$ is equivalent to $x^{n+1} \le e^x$.

## Solution

(a) Example 2 of Section 8.2 shows that the exponential dominates every power: $\lim_{x\to\infty}\frac{x^{n+1}}{e^x} = 0$ for any fixed $n$. Hence there is $M$ such that $\frac{x^{n+1}}{e^x} \le 1$ for $x \ge M$, i.e.

$$\frac{x^{n-1}}{e^x} = \frac{1}{x^2}\cdot\frac{x^{n+1}}{e^x} \le \frac{1}{x^2} \text{ for } x \ge M.$$

The left side is positive, which gives $0 < \frac{x^{n-1}}{e^x} \le \frac{1}{x^2}$.

(b) On $[1,M]$ the integrand is continuous, so $\int_1^M x^{n-1}e^{-x}dx$ is finite. On $[M,\infty)$ part (a) gives $x^{n-1}e^{-x} \le 1/x^2$, and $\int_M^\infty x^{-2}dx$ converges. By the Comparison Test, $\int_M^\infty x^{n-1}e^{-x}dx$ converges, so $\int_1^\infty x^{n-1}e^{-x}dx$ converges.