---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 7
question_label: "7.4 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q207.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int t(3t+2)^{3/2}\,dt$$

## Hint

Substitute $u = 3t+2$, so that $t = (u-2)/3$.

## Solution

Let $u = 3t+2$. Then $t = (u-2)/3$ and $dt = du/3$, so

$$\int t(3t+2)^{3/2}\,dt = \frac{1}{9}\int (u-2)u^{3/2}\,du = \frac{1}{9}\int\left(u^{5/2}-2u^{3/2}\right)du = \frac{1}{9}\left(\frac{2}{7}u^{7/2}-\frac{4}{5}u^{5/2}\right)+C.$$

That is,

$$\frac{2}{63}u^{7/2}-\frac{4}{45}u^{5/2}+C = \frac{2}{315}u^{5/2}(5u-14)+C.$$

Since $5u-14 = 5(3t+2)-14 = 15t-4$,

$$\boxed{\int t(3t+2)^{3/2}\,dt = \frac{2}{315}(15t-4)(3t+2)^{5/2}+C}.$$
