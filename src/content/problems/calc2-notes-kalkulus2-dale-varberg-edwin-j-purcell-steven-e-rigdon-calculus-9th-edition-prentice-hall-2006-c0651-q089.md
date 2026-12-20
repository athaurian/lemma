---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 89
question_label: "12.7 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q089.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

19. Find the parametric equations of the line that is tangent to the curve of intersection of the surfaces
$$f(x,y,z)=9x^{2}+4y^{2}+4z^{2}-41=0$$
and
$$g(x,y,z)=2x^{2}-y^{2}+3z^{2}-10=0$$
at the point $(1,2,2)$. *Hint:* This line is perpendicular to $\nabla f(1,2,2)$ and $\nabla g(1,2,2)$.

## Hint

The direction of the line is $\nabla f\times\nabla g$ at the point, and the line passes through $(1,2,2)$.

## Solution

The point $(1,2,2)$ lies on both surfaces: $9+16+16=41$ and $2-4+12=10$. The gradients are
$$\nabla f=(18x,8y,8z),\qquad \nabla g=(4x,-2y,6z),$$
so at $(1,2,2)$,
$$\nabla f=(18,16,16),\qquad \nabla g=(4,-4,12).$$
The direction of the tangent line is
$$\nabla f\times\nabla g=\left(16\cdot 12-16\cdot(-4),\ 16\cdot 4-18\cdot 12,\ 18\cdot(-4)-16\cdot 4\right)=(256,-152,-136)=8(32,-19,-17).$$
Using the simpler direction $(32,-19,-17)$, the line is
$$x=1+32t,\qquad y=2-19t,\qquad z=2-17t.$$