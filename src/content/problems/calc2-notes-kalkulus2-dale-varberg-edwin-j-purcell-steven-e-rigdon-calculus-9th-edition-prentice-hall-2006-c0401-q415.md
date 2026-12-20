---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q415"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 15
question_label: "7.6 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q415.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{dx}{9-16x^2}$

(b) $\int \frac{e^{x}}{9-16e^{2x}}\,dx$

## Hint

Use $\int \frac{du}{a^2-u^2} = \frac{1}{2a}\ln\left|\frac{a+u}{a-u}\right| + C$ with $a = 3$ and $u = 4x$ for (a), and $u = 4e^{x}$ for (b).

## Solution

(a) Since $9-16x^2 = 3^2-(4x)^2$, the table gives

$$\int \frac{dx}{9-16x^2} = \frac{1}{2\cdot 3}\ln\left|\frac{3+4x}{3-4x}\right| + C = \boxed{\frac{1}{24}\ln\left|\frac{3+4x}{3-4x}\right| + C}$$

(b) Let $u = e^{x}$, so $du = e^{x}\,dx$ and $e^{2x} = u^2$. Then (b) is

$$\int \frac{du}{9-16u^2} = \frac{1}{24}\ln\left|\frac{3+4u}{3-4u}\right| + C = \boxed{\frac{1}{24}\ln\left|\frac{3+4e^{x}}{3-4e^{x}}\right| + C}$$
