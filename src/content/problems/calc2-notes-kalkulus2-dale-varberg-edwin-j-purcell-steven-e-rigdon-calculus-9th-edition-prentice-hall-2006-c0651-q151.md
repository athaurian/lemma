---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 151
question_label: "12.8 Exercise 51"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q151.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

51. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=\cos(|x|+y^{2})+10x\exp(-x^{2}-y^{2})$; $-2\le x\le 2$, $-2\le y\le 2$; global maximum and global minimum.

## Hint

The cosine term depends on $|x|$ and $y^{2}$ only, while the second term is odd in nothing and favors $x>0$ for a positive contribution. Search numerically and check the candidates on the line $y=0$.

## Solution

The function is continuous on a closed square, so both extrema exist. The cosine term is at most $1$ and the exponential term is at most $10\max_x x e^{-x^{2}}\approx 4.29$, at $x=1/\sqrt2$.

A numerical search, a fine grid followed by local refinement, gives:

- **Global maximum** $\approx 5.0607$ at $(0.6717,0)$.
  Here $\cos(0.6717)\approx 0.7826$ and $10(0.6717)e^{-0.4512}\approx 4.2775$, with sum $5.0601$, and the refined value is $5.0607$.
- **Global minimum** $\approx -3.5417$ at $(-0.7480,0)$.
  Here $\cos(0.7480)\approx 0.7333$ and $10(-0.7480)e^{-0.5595}\approx -4.2750$, with sum $-3.5417$.

On the line $y=0$ the partial derivative in $y$ vanishes identically, and the second derivative in $y$ is negative there, so $y=0$ carries the extremes in the $y$ direction. The values in the interior of each edge of the square are smaller in absolute value than these, and the corners give $\cos(2+4)+10(\pm 2)e^{-8}\approx 0.96\pm 0.0067$.
