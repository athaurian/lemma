---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q410"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 10
question_label: "7.6 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q410.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-12, evaluate the given integral.

$$\int_3^4 \frac{1}{t-\sqrt{2t}}\,dt$$

## Hint

Substitute $u = \sqrt{t}$, so that $t = u^2$ and $dt = 2u\,du$.

## Solution

Let $u = \sqrt{t}$. Then $t = u^2$, $dt = 2u\,du$, and

$$t - \sqrt{2t} = u^2 - \sqrt{2}\,u = u\left(u - \sqrt{2}\right).$$

The limits become $u = \sqrt{3}$ and $u = 2$, so

$$\int_3^4 \frac{dt}{t-\sqrt{2t}} = \int_{\sqrt{3}}^{2} \frac{2u\,du}{u\left(u-\sqrt{2}\right)} = 2\int_{\sqrt{3}}^{2} \frac{du}{u-\sqrt{2}} = 2\left[\ln\left|u-\sqrt{2}\right|\right]_{\sqrt{3}}^{2}.$$

Since $2 > \sqrt{2}$ and $\sqrt{3} > \sqrt{2}$, both arguments are positive, and the value is

$$\boxed{2\ln\frac{2-\sqrt{2}}{\sqrt{3}-\sqrt{2}}}$$
