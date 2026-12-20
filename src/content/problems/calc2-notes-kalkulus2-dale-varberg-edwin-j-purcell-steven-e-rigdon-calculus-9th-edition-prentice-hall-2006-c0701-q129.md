---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.7 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Center of mass of the tetrahedron bounded by the planes $x+y+z=1$, $x=0$, $y=0$, and $z=0$ if the density is proportional to the sum of the coordinates of the point

## Hint

With $\delta=k(x+y+z)$ the mass is $k/8$, and symmetry gives $\bar x=\bar y=\bar z$.

## Solution

With $\delta=k(x+y+z)$ over the tetrahedron $x,y,z\ge 0$, $x+y+z\le 1$: $$m = k\int_0^1\int_0^{1-x}\int_0^{1-x-y}(x+y+z)\,dz\,dy\,dx = \frac{k}{8}.$$ By symmetry $\bar x=\bar y=\bar z$, and $$M_z = k\int_0^1\int_0^{1-x}\int_0^{1-x-y} z(x+y+z)\,dz\,dy\,dx = \frac{k}{30},$$ so each coordinate equals $\frac{k/30}{k/8}=\frac{4}{15}$ and the center of mass is $\boxed{\left(\frac{4}{15},\frac{4}{15},\frac{4}{15}\right)}$.
