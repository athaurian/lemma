---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q76"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 48
question_label: "4.4 Exercise 48"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q76.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_0^{\pi/6} \frac{\sin\theta}{\cos^3\theta}\,d\theta$$

## Hint

Let $u = \cos\theta$. Then $du = -\sin\theta\,d\theta$, and the integrand becomes $-u^{-3}\,du$.

## Solution

Let $u = \cos\theta$, $du = -\sin\theta\,d\theta$. The limits become $u = 1$ and $u = \sqrt3/2$:
$$\int_0^{\pi/6} \frac{\sin\theta}{\cos^3\theta}\,d\theta = -\int_1^{\sqrt3/2} u^{-3}\,du = \left[\frac{1}{2u^2}\right]_1^{\sqrt3/2} = \frac12\left(\frac43 - 1\right) = \boxed{\frac16}.$$
