---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q409"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 9
question_label: "7.6 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q409.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int_0^5 x\sqrt{x+2}\,dx$$

## Hint

Substitute $u = x+2$, so that $x = u-2$ and $dx = du$.

## Solution

Let $u = x+2$, so $x = u-2$ and $dx = du$. The limits become $u = 2$ and $u = 7$, so

$$\int_0^5 x\sqrt{x+2}\,dx = \int_2^7 (u-2)u^{1/2}\,du = \int_2^7 \left(u^{3/2} - 2u^{1/2}\right)du.$$

Thus

$$\left[\frac{2}{5}u^{5/2} - \frac{4}{3}u^{3/2}\right]_2^7 = \left(\frac{98}{5}\sqrt{7} - \frac{28}{3}\sqrt{7}\right) - \left(\frac{8}{5}\sqrt{2} - \frac{8}{3}\sqrt{2}\right) = \frac{154}{15}\sqrt{7} + \frac{16}{15}\sqrt{2}.$$

So the integral equals $\boxed{\frac{2}{15}\left(77\sqrt{7} + 8\sqrt{2}\right)}$.
