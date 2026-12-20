---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "7.4 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q203.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int \frac{t\,dt}{\sqrt{3t+4}}$$

## Hint

Substitute $u = 3t+4$, so that $t = (u-4)/3$.

## Solution

Let $u = 3t+4$. Then $t = (u-4)/3$ and $dt = du/3$, so

$$\int \frac{t\,dt}{\sqrt{3t+4}} = \frac{1}{9}\int \frac{u-4}{\sqrt{u}}\,du = \frac{1}{9}\int\left(u^{1/2}-4u^{-1/2}\right)du = \frac{1}{9}\left(\frac{2}{3}u^{3/2}-8u^{1/2}\right)+C.$$

That is,

$$\frac{2}{27}u^{3/2}-\frac{8}{9}u^{1/2}+C = \frac{2}{27}u^{1/2}(u-12)+C.$$

Back-substituting $u = 3t+4$ and $u-12 = 3t-8$:

$$\boxed{\int \frac{t\,dt}{\sqrt{3t+4}} = \frac{2}{27}(3t-8)\sqrt{3t+4}+C}.$$
