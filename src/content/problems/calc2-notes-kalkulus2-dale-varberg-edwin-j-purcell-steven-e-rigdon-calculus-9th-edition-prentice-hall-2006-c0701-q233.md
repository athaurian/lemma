---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q233"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.10 Sample Test Problem 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q233.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $\iint_S (x+y)\,dA$, where $S$ is the region bounded by $y = \sin x$ and $y = 0$ between $x = 0$ and $x = \pi$.

## Hint

For fixed $x$, $y$ runs from $0$ to $\sin x$. Use $\int x\sin x\,dx = \sin x - x\cos x$ and $\int\sin^2 x\,dx = \frac{x}{2}-\frac{\sin 2x}{4}$.

## Solution

$$\iint_S (x+y)\,dA = \int_0^\pi\int_0^{\sin x}(x+y)\,dy\,dx = \int_0^\pi\left(x\sin x + \frac{\sin^2 x}{2}\right)dx.$$
Here $\int_0^\pi x\sin x\,dx = \left[\sin x - x\cos x\right]_0^\pi = \pi$ and $\int_0^\pi \sin^2 x\,dx = \frac{\pi}{2}$, so the value is $\pi + \frac{\pi}{4} = \boxed{\frac{5\pi}{4}}$.
