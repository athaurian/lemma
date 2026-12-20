---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q209"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 9
question_label: "7.4 Exercise 9"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q209.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx$$

## Hint

Substitute $x = 2\sin\theta$ and use $\cos^{2}\theta = 1-\sin^{2}\theta$.

## Solution

Let $x = 2\sin\theta$, so $dx = 2\cos\theta\,d\theta$ and $\sqrt{4-x^{2}} = 2\cos\theta$. Then

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx = \int\frac{2\cos\theta\cdot 2\cos\theta}{2\sin\theta}\,d\theta = 2\int\frac{\cos^{2}\theta}{\sin\theta}\,d\theta = 2\int\left(\csc\theta-\sin\theta\right)d\theta.$$

Hence

$$2\ln\left|\csc\theta-\cot\theta\right|+2\cos\theta+C.$$

From $\sin\theta = x/2$ we get $\csc\theta = 2/x$, $\cot\theta = \sqrt{4-x^{2}}/x$ and $\cos\theta = \sqrt{4-x^{2}}/2$, so

$$\boxed{\int\frac{\sqrt{4-x^{2}}}{x}\,dx = 2\ln\left|\frac{2-\sqrt{4-x^{2}}}{x}\right|+\sqrt{4-x^{2}}+C}.$$
