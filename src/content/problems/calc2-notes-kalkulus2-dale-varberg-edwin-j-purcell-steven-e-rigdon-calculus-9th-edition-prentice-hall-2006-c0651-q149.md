---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q149"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 149
question_label: "12.8 Exercise 49"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q149.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

49. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=8\cos(xy+2x)+x^{2}y^{2}$; $-3\le x\le 3$, $-3\le y\le 3$; global maximum and global minimum.

## Hint

The cosine term is at most $8$ and the polynomial term grows, so the largest values are at corners. The smallest value of the cosine is reached where $xy+2x=\pi$, for example at $x=-\pi/2$, $y=0$.

## Solution

A numerical search on the square, a fine grid followed by local refinement, gives:

The **global maximum** is $\approx 74.922$ at the corner $(-3,3)$, where $xy+2x=-15$ and
$$f=8\cos(-15)+81\approx 8(-0.7597)+81\approx 74.922.$$
The **global minimum** is $-8$ at $\left(-\frac{\pi}{2},0\right)$, where $xy+2x=-\pi$ and $x^{2}y^{2}=0$, so
$$f=8\cos(-\pi)+0=-8.$$

Along the line $y=0$ the function is $8\cos(2x)$, which oscillates between $-8$ and $8$, but the $x^{2}y^{2}$ term dominates near the corners and lifts the maximum to about $74.9$.
