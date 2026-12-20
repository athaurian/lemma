---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 174
question_label: "12.9 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 42"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 674
    excerpt: "Let $(a,b,c)$ be a fixed point in the first octant. Find the plane through this point that cuts off from the first octant the tetrahedron of minimum volume, and determine the resulting volume."
has_diagram: false
---

## Problem

20. Problem 42: Hint: Let the plane be $\frac{x}{A}+\frac{y}{B}+\frac{z}{C}=1$.

## Hint

This is Problem 42 of Section 12.8. The plane must pass through $(a,b,c)$ and the tetrahedron has volume $\frac{ABC}{6}$.

## Solution

Let the plane be
$$\frac{x}{A}+\frac{y}{B}+\frac{z}{C}=1,\qquad A,B,C>0,$$
so it cuts off the tetrahedron with volume $V=\frac{ABC}{6}$, and it passes through $(a,b,c)$:
$$g=\frac{a}{A}+\frac{b}{B}+\frac{c}{C}-1=0.$$
Maximize $ABC$ subject to $g=0$, or equivalently minimize $uvw$ with $u=\frac1A$, $v=\frac1B$, $w=\frac1C$ subject to $au+bv+cw=1$. From $\nabla(uvw)=\lambda\nabla(au+bv+cw)$:
$$vw=\lambda a,\qquad uw=\lambda b,\qquad uv=\lambda c.$$
Multiplying by $u$, $v$, $w$ gives $uvw=\lambda au=\lambda bv=\lambda cw$, so $au=bv=cw=\frac13$, that is $A=3a$, $B=3b$, $C=3c$.

The plane is
$$\frac{x}{3a}+\frac{y}{3b}+\frac{z}{3c}=1,$$
and the minimum volume is
$$V=\frac{27abc}{6}=\frac{9abc}{2}.$$
