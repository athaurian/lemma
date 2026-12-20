---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q087"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 87
question_label: "12.7 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q087.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

17. Find a point on the surface $x^{2}+2y^{2}+3z^{2}=12$ where the tangent plane is perpendicular to the line with parametric equations: $x=1+2t$, $y=3+8t$, $z=2-6t$.

## Hint

A plane perpendicular to a line has normal parallel to the line's direction $(2,8,-6)$.

## Solution

For $F=x^{2}+2y^{2}+3z^{2}-12$, the normal is
$$\nabla F=(2x,4y,6z).$$
It must be parallel to the direction of the line, $(2,8,-6)$, so
$$(2x,4y,6z)=\lambda(2,8,-6),$$
that is, $x=\lambda$, $y=2\lambda$, $z=-\lambda$. Substituting into the surface equation,
$$\lambda^{2}+2(2\lambda)^{2}+3(-\lambda)^{2}=12\lambda^{2}=12,$$
so $\lambda=\pm 1$. This gives the two points $(1,2,-1)$ and $(-1,-2,1)$ (each works, so one answer is $(1,2,-1)$).