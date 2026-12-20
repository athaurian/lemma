---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q019"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 19
question_label: "12.5 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q019.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

The temperature at $(x,y,z)$ of a solid sphere centered at the origin is given by
$$T(x,y,z)=\frac{200}{5+x^{2}+y^{2}+z^{2}}.$$
(a) By inspection, decide where the solid sphere is hottest.
(b) Find a vector pointing in the direction of greatest increase of temperature at $(1,-1,1)$.
(c) Does the vector of part (b) point toward the origin?

## Hint

$T$ is largest where the denominator is smallest, and the gradient points in the direction of greatest increase.

## Solution

(a) The denominator $5+x^{2}+y^{2}+z^{2}$ is smallest at the origin, where it equals $5$. Hence the sphere is hottest at $(0,0,0)$, with $T=200/5=40$.

(b) Write $r^{2}=x^{2}+y^{2}+z^{2}$. Then
$$\nabla T=-\frac{400}{(5+r^{2})^{2}}(x,y,z).$$
At $(1,-1,1)$ we have $r^{2}=3$, so
$$\nabla T(1,-1,1)=-\frac{400}{64}(1,-1,1)=\left(-\frac{25}{4},\ \frac{25}{4},\ -\frac{25}{4}\right).$$
This is the direction of greatest increase of temperature.

(c) The vector in (b) is $-\frac{25}{4}(1,-1,1)$, the negative of the position vector of the point. Therefore it points directly toward the origin, as expected since the hottest point is the center.
