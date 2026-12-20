---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q598"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 36
question_label: "7.7 Sample Test Problem 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q598.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{\sqrt{x^2+a^2}}{x^4}\,dx$$

## Hint

Substitute $x = a\tan\theta$.

## Solution

Let $x = a\tan\theta$, so $dx = a\sec^2\theta\,d\theta$ and $\sqrt{x^2+a^2} = a\sec\theta$. Then

$$\int\frac{a\sec\theta\cdot a\sec^2\theta}{a^4\tan^4\theta}\,d\theta = \frac{1}{a^2}\int\frac{\cos\theta}{\sin^4\theta}\,d\theta = -\frac{1}{3a^2\sin^3\theta}+C.$$

Since $\sin\theta = \frac{x}{\sqrt{x^2+a^2}}$,

$$\boxed{-\frac{(x^2+a^2)^{3/2}}{3a^2x^3}+C}$$
