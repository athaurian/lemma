---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q503"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "7.6 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q503.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

$$\int \frac{\cos^2 t\,\sin t}{\sqrt{\cos t + 1}}\,dt$$

## Hint

Substitute $u = \cos t + 1$.

## Solution

Let $u = \cos t + 1$. Then $du = -\sin t\,dt$ and $\cos t = u-1$, so

$$\int \frac{(u-1)^2}{\sqrt{u}}(-du) = -\int\left(u^{3/2}-2u^{1/2}+u^{-1/2}\right)du = -\left(\frac25 u^{5/2}-\frac43 u^{3/2}+2u^{1/2}\right)+C.$$

Factoring out $-2\sqrt{u}$,

$$= -\frac{2\sqrt{u}}{15}\left(3u^2-10u+15\right) + C.$$

With $u = \cos t+1$, $3u^2-10u+15 = 3\cos^2 t - 4\cos t + 8$. Hence

$$\boxed{\frac{2\sqrt{\cos t+1}}{15}\left(-3\cos^2 t + 4\cos t - 8\right) + C}$$
