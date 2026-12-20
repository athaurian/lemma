---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 1
question_label: "7.4 Exercise 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q201.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int x\sqrt{x+1}\,dx$$

## Hint

Substitute $u = x+1$, so that $x = u-1$.

## Solution

Let $u = x+1$. Then $x = u-1$ and $dx = du$, so

$$\int x\sqrt{x+1}\,dx = \int (u-1)u^{1/2}\,du = \int\left(u^{3/2}-u^{1/2}\right)du = \frac{2}{5}u^{5/2}-\frac{2}{3}u^{3/2}+C.$$

Factor out $u^{3/2}$:

$$\frac{2}{5}u^{5/2}-\frac{2}{3}u^{3/2} = u^{3/2}\left(\frac{2}{5}u-\frac{2}{3}\right) = \frac{2}{15}u^{3/2}(3u-5).$$

Since $3u-5 = 3(x+1)-5 = 3x-2$ and $u^{3/2} = (x+1)^{3/2}$,

$$\boxed{\int x\sqrt{x+1}\,dx = \frac{2}{15}(3x-2)(x+1)^{3/2}+C}.$$
