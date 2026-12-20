---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "7.4 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q204.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int \frac{x^{2}+3x}{\sqrt{x+4}}\,dx$$

## Hint

Substitute $u = x+4$, then expand the numerator in powers of $u$.

## Solution

Let $u = x+4$. Then $x = u-4$ and $dx = du$, and

$$x^{2}+3x = (u-4)^{2}+3(u-4) = u^{2}-8u+16+3u-12 = u^{2}-5u+4.$$

Therefore

$$\int \frac{x^{2}+3x}{\sqrt{x+4}}\,dx = \int\left(u^{3/2}-5u^{1/2}+4u^{-1/2}\right)du = \frac{2}{5}u^{5/2}-\frac{10}{3}u^{3/2}+8u^{1/2}+C.$$

Factor out $2u^{1/2}$:

$$2u^{1/2}\left(\frac{1}{5}u^{2}-\frac{5}{3}u+4\right) = \frac{2u^{1/2}}{15}\left(3u^{2}-25u+60\right).$$

With $u = x+4$,

$$3u^{2}-25u+60 = 3(x+4)^{2}-25(x+4)+60 = 3x^{2}-x+8,$$

so

$$\boxed{\int \frac{x^{2}+3x}{\sqrt{x+4}}\,dx = \frac{2}{15}\left(3x^{2}-x+8\right)\sqrt{x+4}+C}.$$
