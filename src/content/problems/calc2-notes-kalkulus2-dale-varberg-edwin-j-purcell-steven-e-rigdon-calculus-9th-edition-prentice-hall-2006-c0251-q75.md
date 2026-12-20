---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q75"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 47
question_label: "4.4 Exercise 47"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q75.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_0^{\pi/6} \sin^3\theta\cos\theta\,d\theta$$

## Hint

Set $u = \sin\theta$, $du = \cos\theta\,d\theta$. The limits become $u = 0$ and $u = 1/2$.

## Solution

Let $u = \sin\theta$, $du = \cos\theta\,d\theta$. When $\theta = 0$, $u = 0$, and when $\theta = \pi/6$, $u = 1/2$:
$$\int_0^{\pi/6} \sin^3\theta\cos\theta\,d\theta = \int_0^{1/2} u^3\,du = \left[\frac{u^4}{4}\right]_0^{1/2} = \boxed{\frac{1}{64}}.$$
