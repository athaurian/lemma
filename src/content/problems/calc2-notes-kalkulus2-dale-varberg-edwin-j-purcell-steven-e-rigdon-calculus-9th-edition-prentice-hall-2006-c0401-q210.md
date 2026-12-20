---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 10
question_label: "7.4 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q210.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int\frac{x^{2}\,dx}{\sqrt{16-x^{2}}}$$

## Hint

Substitute $x = 4\sin\theta$, so $dx = 4\cos\theta\,d\theta$.

## Solution

Let $x = 4\sin\theta$. Then $dx = 4\cos\theta\,d\theta$ and $\sqrt{16-x^{2}} = 4\cos\theta$, so

$$\int\frac{x^{2}\,dx}{\sqrt{16-x^{2}}} = \int\frac{16\sin^{2}\theta\cdot 4\cos\theta}{4\cos\theta}\,d\theta = 16\int\sin^{2}\theta\,d\theta = 16\left(\frac{\theta}{2}-\frac{\sin 2\theta}{4}\right)+C.$$

That is,

$$8\theta-8\sin\theta\cos\theta+C.$$

Since $\theta = \arcsin(x/4)$, $\sin\theta = x/4$ and $\cos\theta = \sqrt{16-x^{2}}/4$,

$$\boxed{\int\frac{x^{2}\,dx}{\sqrt{16-x^{2}}} = 8\arcsin\frac{x}{4}-\frac{x}{2}\sqrt{16-x^{2}}+C}.$$
