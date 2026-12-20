---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 136
question_label: "12.8 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q136.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

36. Find the maximum and minimum values of $f(x,y)=x^{2}+y^{2}$ on the ellipse with interior $x^{2}/a^{2}+y^{2}/b^{2}\le 1$, where $a>b$. Hint: Parametrize the boundary by $x=a\cos t$, $y=b\sin t$, $0\le t\le 2\pi$.

## Hint

The origin is an interior critical point and gives the minimum. On the boundary, $x^{2}+y^{2}=a^{2}\cos^{2}t+b^{2}\sin^{2}t$ is largest where $\cos^{2}t$ is largest.

## Solution

$f_x=2x$ and $f_y=2y$ give the interior critical point $(0,0)$, where $f=0$. Since $f\ge 0$, this is the global minimum.

On the boundary, with $x=a\cos t$ and $y=b\sin t$,
$$f=a^{2}\cos^{2}t+b^{2}\sin^{2}t=b^{2}+(a^{2}-b^{2})\cos^{2}t.\qquad 0\le t\le 2\pi.$$
Because $a^{2}-b^{2}>0$, this is largest when $\cos^{2}t=1$ and smallest when $\cos t=0$. Therefore the **maximum is $a^{2}$**, at $(\pm a,0)$, and the **minimum is $b^{2}$** on the boundary, at $(0,\pm b)$, while the origin gives the smaller value $0$.

Hence the **global minimum is $0$** at $(0,0)$ and the **global maximum is $a^{2}$** at $(\pm a,0)$.
