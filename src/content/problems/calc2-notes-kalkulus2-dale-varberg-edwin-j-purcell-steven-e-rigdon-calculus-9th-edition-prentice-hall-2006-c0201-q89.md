---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q89"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 50
question_label: "3.8 Exercise 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q89.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the indefinite integral
$$\int \sin^3\left[(x^2+1)^4\right]\cos\left[(x^2+1)^4\right](x^2+1)^3x\,dx.$$
Hint: Let $u = \sin(x^2+1)^4$.

## Hint

Substitute $u = \sin\left[(x^2+1)^4\right]$; $du = 8x(x^2+1)^3\cos\left[(x^2+1)^4\right]dx$.

## Solution

Let $u = \sin\left[(x^2+1)^4\right]$. Then
$$du = \cos\left[(x^2+1)^4\right]\cdot 4(x^2+1)^3\cdot 2x\,dx = 8x(x^2+1)^3\cos\left[(x^2+1)^4\right]dx,$$
so the integral becomes
$$\frac18\int u^3\,du = \frac{u^4}{32} + C.$$
Hence
$$\boxed{\frac{\sin^4\left[(x^2+1)^4\right]}{32} + C}.$$
