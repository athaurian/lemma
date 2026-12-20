---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q249"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 6
question_label: "Sample Test 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q249.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_0^{\pi/2} \cos^4 x\sin x\,dx$$

## Hint

Substitute $u = cos x$.

## Solution

Let $u = \cos x$, so $du = -\sin x\,dx$. The limits become $u = 1$ and $u = 0$.
$$\int_0^{\pi/2}\cos^4 x\sin x\,dx = \int_1^0 u^4(-du) = \int_0^1 u^4\,du = \left[\frac{u^5}{5}\right]_0^1 = \boxed{\frac15}.$$
