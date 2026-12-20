---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q99"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.6 Exercise 25"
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

Show that the surface area of a nonvertical plane over a region $S$ in the $xy$-plane is $A(S)\sec\gamma$ where $\gamma$ is the acute angle between a normal vector to the plane and the positive $z$-axis.

## Hint

Write the plane as $z=ax+by+c$ and compute both $\sec\gamma$ and the area element.

## Solution

Write the plane as $z=ax+by+c$ over a region $S$ in the $xy$-plane. Its area is $$\iint_S\sqrt{1+a^2+b^2}\,dA = A(S)\sqrt{1+a^2+b^2}.$$ A normal vector is $(-a,-b,1)$, so the acute angle $\gamma$ with the positive $z$-axis satisfies $$\cos\gamma = \frac{1}{\sqrt{1+a^2+b^2}}.$$ Hence $\sec\gamma=\sqrt{1+a^2+b^2}$ and the surface area is $A(S)\sec\gamma$.
