---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q221"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 221
question_label: "Sample Test Problem 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q221.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

In each case, find the indicated limit or state that it does not exist.
(a) $\displaystyle\lim_{(x,y)\to(2,2)}\frac{x^{2}-2y}{x^{2}+2y}$
(b) $\displaystyle\lim_{(x,y)\to(2,2)}\frac{x^{2}+2y}{x^{2}-2y}$
(c) $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^{4}-4y^{4}}{x^{2}+2y^{2}}$

## Hint

For (a) and (b) check the denominator at $(2,2)$. For (c) factor the numerator as a difference of squares.

## Solution

(a) The function is continuous at $(2,2)$ because the denominator $x^{2}+2y=8$ is nonzero, so
$$\lim_{(x,y)\to(2,2)}\frac{x^{2}-2y}{x^{2}+2y}=\frac{4-4}{4+4}=0.$$

(b) The numerator tends to $8$ while the denominator $x^{2}-2y$ tends to $0$, so the quotient is unbounded near $(2,2)$. The limit does not exist.

(c) Factor the numerator:
$$\frac{x^{4}-4y^{4}}{x^{2}+2y^{2}}=\frac{(x^{2}-2y^{2})(x^{2}+2y^{2})}{x^{2}+2y^{2}}=x^{2}-2y^{2}$$
for $(x,y)\ne(0,0)$. Hence
$$\lim_{(x,y)\to(0,0)}\frac{x^{4}-4y^{4}}{x^{2}+2y^{2}}=\lim_{(x,y)\to(0,0)}(x^{2}-2y^{2})=0.$$
