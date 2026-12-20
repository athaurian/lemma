---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 159
question_label: "12.9 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

5. Find the minimum of $f(x,y,z)=x^{2}+y^{2}+z^{2}$ subject to the constraint $x+3y-2z=12$.

## Hint

This is the squared distance from the origin to a plane. Lagrange's equations give $(x,y,z)$ proportional to $(1,3,-2)$.

## Solution

$\nabla f=(2x,2y,2z)$ and $\nabla g=(1,3,-2)$, so
$$2x=\lambda,\qquad 2y=3\lambda,\qquad 2z=-2\lambda,$$
that is $x=\frac{\lambda}{2}$, $y=\frac{3\lambda}{2}$, $z=-\lambda$. The constraint gives
$$\frac{\lambda}{2}+\frac{9\lambda}{2}+2\lambda=7\lambda=12,$$
so $\lambda=\frac{12}{7}$ and
$$(x,y,z)=\left(\frac67,\frac{18}{7},-\frac{12}{7}\right).$$
The minimum value is
$$f=\frac{36+324+144}{49}=\frac{504}{49}=\frac{72}{7}.$$
Equivalently, the minimum distance is $\frac{12}{\sqrt{14}}$, and $f$ is its square.
