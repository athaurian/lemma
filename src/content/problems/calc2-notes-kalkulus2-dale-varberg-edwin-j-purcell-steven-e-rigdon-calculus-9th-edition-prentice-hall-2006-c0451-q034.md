---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "8.4 Exercise 22"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^{\pi/2} \frac{\cos x}{\sqrt[3]{\sin x}}\,dx$$

## Hint

Substitute $u = \sin x$. The exponent $-1/3$ is larger than $-1$, so the improper integral converges.

## Solution

Let $u = \sin x$, $du = \cos x\,dx$. As $x$ runs from $0$ to $\pi/2$, $u$ runs from $0$ to $1$. Then

$$\int_0^{\pi/2} \frac{\cos x}{\sqrt[3]{\sin x}}\,dx = \int_0^1 u^{-1/3}\,du = \left[\frac{3}{2}u^{2/3}\right]_0^1 = \frac{3}{2}.$$

The integral converges to $\frac{3}{2}$.