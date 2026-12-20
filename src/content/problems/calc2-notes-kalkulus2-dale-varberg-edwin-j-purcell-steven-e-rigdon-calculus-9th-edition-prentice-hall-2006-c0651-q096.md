---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q096"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 96
question_label: "12.7 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q096.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

26. A bee sat at the point $(1,2,1)$ on the ellipsoid $x^{2}+y^{2}+2z^{2}=6$ (distances in feet). At $t=0$, it took off along the normal line at a speed of 4 feet per second. Where and when did it hit the plane $2x+3y+z=49$?

## Hint

The normal direction is $\nabla F=(2x,2y,4z)$ at $(1,2,1)$. Use the speed to build the position vector as a function of time.

## Solution

For $F=x^{2}+y^{2}+2z^{2}$, the normal is
$$\nabla F=(2x,2y,4z),$$
so at $(1,2,1)$ the normal direction is $(2,4,4)=2(1,2,2)$, with unit vector $\frac13(1,2,2)$. At 4 feet per second the velocity is $\frac43(1,2,2)$, so the bee's position at time $t$ is
$$\mathbf{r}(t)=\left(1+\frac{4t}{3},\ 2+\frac{8t}{3},\ 1+\frac{8t}{3}\right).$$
On the plane $2x+3y+z=49$,
$$2\left(1+\frac{4t}{3}\right)+3\left(2+\frac{8t}{3}\right)+\left(1+\frac{8t}{3}\right)=9+\frac{40t}{3}=49,$$
so $t=3$ seconds. The point of impact is
$$\mathbf{r}(3)=(5,10,9).$$
(Note: the printed point gives $x^{2}+y^{2}+2z^{2}=7$, not $6$, so the constant in the source appears to be a typo. The normal direction $(1,2,2)$ at $(1,2,1)$ is the same in any case.)