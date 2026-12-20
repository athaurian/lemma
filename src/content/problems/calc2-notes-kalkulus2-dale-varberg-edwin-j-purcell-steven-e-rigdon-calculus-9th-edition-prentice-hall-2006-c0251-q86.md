---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q86"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 58
question_label: "4.4 Exercise 58"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q86.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_{-\pi/2}^{\pi/2} x^2\sin^2(x^3)\cos(x^3)\,dx$$

## Hint

Set $u = x^3$, $du = 3x^2\,dx$. The limits become $u = -\pi^3/8$ and $u = \pi^3/8$.

## Solution

Let $u = x^3$, $du = 3x^2\,dx$. When $x = -\pi/2$, $u = -\pi^3/8$, and when $x = \pi/2$, $u = \pi^3/8$:
$$\int_{-\pi/2}^{\pi/2} x^2\sin^2(x^3)\cos(x^3)\,dx = \frac13\int_{-\pi^3/8}^{\pi^3/8} \sin^2 u\cos u\,du = \frac13\left[\frac{\sin^3 u}{3}\right]_{-\pi^3/8}^{\pi^3/8} = \boxed{\frac29\sin^3\frac{\pi^3}{8}}.$$
