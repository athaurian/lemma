---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 113
question_label: "12.8 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 11-14, find the global maximum value and global minimum value of $f$ on $S$ and indicate where each occurs.

13. $f(x,y)=x^{2}-y^{2}+1$;

$S=\{(x,y):x^{2}+y^{2}\le 1\}$ (See Example 5.)

## Hint

The interior critical point $(0,0)$ is a saddle. Parametrize the boundary circle as $x=\cos t$, $y=\sin t$ and optimize the resulting one-variable function.

## Solution

$f_x=2x$ and $f_y=-2y$, so $(0,0)$ is the only interior critical point, and $D=(-2)(2)-0=-4<0$ makes it a saddle point.

On the boundary $x=\cos t$, $y=\sin t$,
$$f=\cos^{2}t-\sin^{2}t+1=\cos(2t)+1.$$
This ranges over $[0,2]$. The value $2$ occurs at $t=0$ or $\pi$, that is at $(\pm 1,0)$. The value $0$ occurs at $t=\pm\pi/2$, that is at $(0,\pm 1)$.

The **global maximum is $2$** at $(\pm 1,0)$ and the **global minimum is $0$** at $(0,\pm 1)$.
