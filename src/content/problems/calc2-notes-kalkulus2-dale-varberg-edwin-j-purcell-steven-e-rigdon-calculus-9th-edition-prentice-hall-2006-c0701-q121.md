---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.7 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-20, sketch the solid $S$. Then write an iterated integral for

$$\iiint_S f(x,y,z)\,dV$$

$S$ is the tetrahedron with vertices $(0,0,0)$, $(3,2,0)$, $(0,3,0)$, and $(0,0,2)$.

## Hint

The base in the $xy$-plane is the triangle $(0,0)$, $(3,2)$, $(0,3)$. Find the plane through the four faces.

## Solution

The base is the triangle with vertices $(0,0)$, $(3,2)$, $(0,3)$ in the $xy$-plane, bounded by $y=3-\frac{x}{3}$ for $0\le x\le 3$. The top face is the plane $z=2-\frac{2x}{9}-\frac{2y}{3}$ (it vanishes on $y=3-\frac{x}{3}$ and equals $2$ at the origin). Hence $$\iiint_S f\,dV = \boxed{\int_0^3\int_0^{3-x/3}\int_0^{2-2x/9-2y/3} f(x,y,z)\,dz\,dy\,dx}$$
