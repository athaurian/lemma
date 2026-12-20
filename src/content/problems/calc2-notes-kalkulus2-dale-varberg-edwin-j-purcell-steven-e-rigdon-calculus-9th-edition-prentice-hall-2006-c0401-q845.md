---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q845"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 45
question_label: "8.2 Exercise 45"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q845.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

45. For $k \ge 0$, find
$$\lim_{n \to \infty} \frac{1^k + 2^k + \cdots + n^k}{n^{k+1}}$$
*Hint:* Though this has the $\infty/\infty$ form, l'Hôpital's Rule is not helpful. Think of a Riemann sum.

## Hint

Divide numerator and denominator by $n^k$ to recognize $\frac{1}{n}\sum_{j=1}^n \left(\frac{j}{n}\right)^k$.

## Solution

Divide numerator and denominator by $n^k$:
$$\frac{1^k + 2^k + \cdots + n^k}{n^{k+1}} = \frac{1}{n}\sum_{j=1}^{n} \left(\frac{j}{n}\right)^k$$
This is a right-endpoint Riemann sum for $f(x) = x^k$ on $[0, 1]$ with $n$ equal subintervals. Since $f$ is continuous,
$$\lim_{n \to \infty} \frac{1}{n}\sum_{j=1}^{n} \left(\frac{j}{n}\right)^k = \int_0^1 x^k \, dx = \frac{1}{k+1}$$
(for $k = 0$ this reads $\int_0^1 1\,dx = 1$).

$$\boxed{\frac{1}{k+1}}$$
