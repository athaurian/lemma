---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q501"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "7.6 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q501.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

$$\int \frac{\cos t\,\sin t}{\sqrt{2\cos t + 1}}\,dt$$

## Hint

Substitute $u = 2\cos t + 1$, so the numerator supplies $du$.

## Solution

Let $u = 2\cos t + 1$. Then $du = -2\sin t\,dt$ and $\cos t = (u-1)/2$, so

$$\int \frac{\cos t\,\sin t}{\sqrt{2\cos t+1}}\,dt = -\frac14\int \frac{u-1}{\sqrt{u}}\,du = -\frac14\int\left(u^{1/2}-u^{-1/2}\right)du$$

$$= -\frac14\left(\frac23 u^{3/2} - 2u^{1/2}\right) + C = \frac{\sqrt{u}}{6}(3-u) + C.$$

Since $3-u = 3-(2\cos t+1) = 2(1-\cos t)$,

$$\boxed{\frac{1}{3}(1-\cos t)\sqrt{2\cos t + 1} + C}$$
