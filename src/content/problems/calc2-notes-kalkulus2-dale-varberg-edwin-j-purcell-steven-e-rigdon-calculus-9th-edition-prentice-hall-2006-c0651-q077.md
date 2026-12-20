---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 77
question_label: "12.7 Exercise 7"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q077.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 665)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-8, find the equation of the tangent plane to the given surface at the indicated point.

7. $z=2e^{3y}\cos 2x$; $(\pi/3,0,-1)$

## Hint

Write the surface as $F=2e^{3y}\cos 2x-z=0$, and use $\sin(2\pi/3)=\sqrt{3}/2$ and $\cos(2\pi/3)=-1/2$.

## Solution

Write $F(x,y,z)=2e^{3y}\cos 2x-z=0$. Then
$$\nabla F=(-4e^{3y}\sin 2x,\ 6e^{3y}\cos 2x,\ -1).$$
At $(\pi/3,0,-1)$, $e^{3y}=1$, $\sin(2\pi/3)=\sqrt{3}/2$, and $\cos(2\pi/3)=-1/2$, so
$$\nabla F(\pi/3,0,-1)=(-2\sqrt{3},-3,-1).$$
The tangent plane is
$$-2\sqrt{3}\left(x-\frac{\pi}{3}\right)-3y-(z+1)=0,$$
which becomes
$$2\sqrt{3}\,x+3y+z=\frac{2\sqrt{3}\,\pi}{3}-1.$$