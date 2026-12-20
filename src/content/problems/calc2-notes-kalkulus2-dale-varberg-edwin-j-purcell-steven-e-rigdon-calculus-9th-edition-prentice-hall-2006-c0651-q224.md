---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q224"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 224
question_label: "Sample Test Problem 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q224.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Find the slope of the tangent line to the curve of intersection of the vertical plane $x-\sqrt{3}y+2\sqrt{3}-1=0$ and the surface $z=x^{2}+y^{2}$ at the point $(1,2,5)$.

## Hint

On the plane, $x=\sqrt{3}(y-2)+1$. Use $dz=2x\,dx+2y\,dy$ to get the tangent vector of the space curve, then divide the vertical rise by the horizontal run.

## Solution

The plane is vertical, and on it
$$x=\sqrt{3}\,y-2\sqrt{3}+1=\sqrt{3}(y-2)+1,$$
so $dx/dy=\sqrt{3}$. On the surface,
$$\frac{dz}{dy}=2x\frac{dx}{dy}+2y=2(1)(\sqrt{3})+2(2)=4+2\sqrt{3}.$$
The horizontal run per unit change of $y$ is $\sqrt{1+(dx/dy)^{2}}=\sqrt{1+3}=2$. Hence the slope of the tangent line is
$$\frac{dz}{\sqrt{dx^{2}+dy^{2}}}=\frac{4+2\sqrt{3}}{2}=2+\sqrt{3}.$$
