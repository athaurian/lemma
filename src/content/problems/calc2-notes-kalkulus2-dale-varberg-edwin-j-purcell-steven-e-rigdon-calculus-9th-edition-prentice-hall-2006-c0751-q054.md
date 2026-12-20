---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q054"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 23
question_label: "14.4 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q054.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate the area of the astroid $x^{2/3} + y^{2/3} = a^{2/3}$. Hint: Parametrize by $x = a\cos^3 t$, $y = a\sin^3 t$, $0 \le t \le 2\pi$.

## Hint

Use $A = \frac{1}{2}\oint_C (x\,dy - y\,dx)$ with the given parametrization.

## Solution

With $x = a\cos^3 t$, $y = a\sin^3 t$,
$$dx = -3a\cos^2 t\sin t\,dt, \qquad dy = 3a\sin^2 t\cos t\,dt.$$
Then
$$x\,dy - y\,dx = 3a^2\left(\cos^4 t\sin^2 t + \sin^4 t\cos^2 t\right)dt = 3a^2\sin^2 t\cos^2 t\,dt.$$
Hence
$$A = \frac{1}{2}\oint_C (x\,dy - y\,dx) = \frac{3a^2}{2}\int_0^{2\pi}\sin^2 t\cos^2 t\,dt = \frac{3a^2}{2}\cdot\frac{\pi}{4} = \boxed{\frac{3\pi a^2}{8}}.$$
