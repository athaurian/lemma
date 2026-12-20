---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q100"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "13.6 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\gamma=\gamma(x,y,f(x,y))$ be the acute angle between the $z$-axis and a normal vector to the surface $z=f(x,y)$ at the point $(x,y,f(x,y))$ on the surface. Show that $\sec\gamma=\sqrt{f_x^2+f_y^2+1}$. (Note that this gives another formula for surface area: $A(G)=\iint_S\sec\gamma\,dA$.)

## Hint

A normal vector is $(-f_x,-f_y,1)$. Compute its angle with $\mathbf{k}$.

## Solution

A normal vector to the surface at $(x,y,f(x,y))$ is $\mathbf{n}=(-f_x,-f_y,1)$. The angle $\gamma$ with the $z$-axis satisfies $$\cos\gamma = \frac{\mathbf{n}\cdot\mathbf{k}}{|\mathbf{n}|} = \frac{1}{\sqrt{f_x^2+f_y^2+1}},$$ so $$\sec\gamma = \sqrt{f_x^2+f_y^2+1}.$$ Since $A(G)=\iint_S\sqrt{f_x^2+f_y^2+1}\,dA$, this gives $A(G)=\iint_S\sec\gamma\,dA$.
