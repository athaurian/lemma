---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q142"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 142
question_label: "12.8 Exercise 42"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q142.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

42. Let $(a,b,c)$ be a fixed point in the first octant. Find the plane through this point that cuts off from the first octant the tetrahedron of minimum volume, and determine the resulting volume.

## Hint

Write the plane as $\frac{x}{A}+\frac{y}{B}+\frac{z}{C}=1$. Then $\frac{a}{A}+\frac{b}{B}+\frac{c}{C}=1$ and the volume is $\frac{ABC}{6}$.

## Solution

Let the plane meet the axes at $(A,0,0)$, $(0,B,0)$, $(0,0,C)$ with $A,B,C>0$. Its equation is
$$\frac{x}{A}+\frac{y}{B}+\frac{z}{C}=1,$$
and it passes through $(a,b,c)$, so
$$\frac{a}{A}+\frac{b}{B}+\frac{c}{C}=1.$$
The tetrahedron has volume $V=\frac{ABC}{6}$. Setting $u=\frac1A$, $v=\frac1B$, $w=\frac1C$, we maximize $uvw$ subject to $au+bv+cw=1$. Lagrange's equations are
$$vw=\lambda a,\qquad uw=\lambda b,\qquad uv=\lambda c.$$
Multiplying by $u$, $v$, $w$ gives $uvw=\lambda au=\lambda bv=\lambda cw$, so $au=bv=cw=\frac13$ by the constraint. Hence $u=\frac{1}{3a}$, $v=\frac{1}{3b}$, $w=\frac{1}{3c}$, that is $A=3a$, $B=3b$, $C=3c$.

The plane is
$$\frac{x}{3a}+\frac{y}{3b}+\frac{z}{3c}=1,$$
and the minimum volume is
$$V=\frac{27abc}{6}=\frac{9abc}{2}.$$
