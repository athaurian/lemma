---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q208"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 8
question_label: "7.4 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q208.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int x(1-x)^{2/3}\,dx$$

## Hint

Substitute $u = 1-x$, so that $x = 1-u$ and $dx = -du$.

## Solution

Let $u = 1-x$. Then $x = 1-u$ and $dx = -du$, so

$$\int x(1-x)^{2/3}\,dx = -\int (1-u)u^{2/3}\,du = \int\left(u^{5/3}-u^{2/3}\right)du = \frac{3}{8}u^{8/3}-\frac{3}{5}u^{5/3}+C.$$

Factor out $u^{5/3}$:

$$\frac{3}{8}u^{8/3}-\frac{3}{5}u^{5/3} = u^{5/3}\left(\frac{3}{8}u-\frac{3}{5}\right) = \frac{3}{40}u^{5/3}(5u-8).$$

Since $5u-8 = 5(1-x)-8 = -5x-3$,

$$\boxed{\int x(1-x)^{2/3}\,dx = -\frac{3}{40}(5x+3)(1-x)^{5/3}+C}.$$
