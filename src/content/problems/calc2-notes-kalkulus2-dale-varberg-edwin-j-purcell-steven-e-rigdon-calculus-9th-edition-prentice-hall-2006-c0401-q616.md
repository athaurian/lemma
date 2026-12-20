---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q616"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 54
question_label: "7.7 Sample Test Problem 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q616.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the table of integrals to evaluate the following integrals:

(a) $\displaystyle\int \frac{\sqrt{81-4x^2}}{x}\,dx$

(b) $\displaystyle\int e^x\left(9-e^{2x}\right)^{3/2}dx$

## Hint

(a) Use $\int\frac{\sqrt{a^2-u^2}}{u}\,du$ with $u = 2x$. (b) Substitute $u = e^x$ and use $\int(a^2-u^2)^{3/2}du$.

## Solution

(a) Let $u = 2x$, so $dx = du/2$ and

$$\int\frac{\sqrt{81-4x^2}}{x}\,dx = \int\frac{\sqrt{81-u^2}}{u}\,du = \sqrt{81-u^2}-9\ln\left|\frac{9+\sqrt{81-u^2}}{u}\right|+C.$$

Therefore

$$\boxed{\sqrt{81-4x^2}-9\ln\left|\frac{9+\sqrt{81-4x^2}}{2x}\right|+C}$$

(b) Let $u = e^x$, $du = e^x\,dx$. Then, using

$$\int(a^2-u^2)^{3/2}du = \frac{u}{8}\left(5a^2-2u^2\right)\sqrt{a^2-u^2}+\frac{3a^4}{8}\arcsin\frac{u}{a}$$

with $a = 3$,

$$\boxed{\frac{e^x}{8}\left(45-2e^{2x}\right)\sqrt{9-e^{2x}}+\frac{243}{8}\arcsin\frac{e^x}{3}+C}$$
