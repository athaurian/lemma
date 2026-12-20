---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 124
question_label: "12.8 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

24. Find the minimum distance between the point $(1,2,0)$ and the quadric cone $z^{2}=x^{2}+y^{2}$.

## Hint

Substitute $z^{2}=x^{2}+y^{2}$ into the squared distance. The resulting free function is a quadratic in $x$ and $y$.

## Solution

Minimize
$$d^{2}=(x-1)^{2}+(y-2)^{2}+z^{2}=(x-1)^{2}+(y-2)^{2}+x^{2}+y^{2}$$
over the cone. Expanding,
$$d^{2}=2x^{2}-2x+1+2y^{2}-4y+4=2\left(x-\frac12\right)^{2}+2(y-1)^{2}+\frac52.$$
The minimum is $\frac52$, at $x=\frac12$, $y=1$ and $z^{2}=\frac14+1=\frac54$, that is $z=\pm\frac{\sqrt5}{2}$.

The minimum distance is $d=\sqrt{\frac52}=\frac{\sqrt{10}}{2}$, at the points $\left(\frac12,1,\pm\frac{\sqrt5}{2}\right)$.
