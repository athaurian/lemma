---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 70
question_label: "70"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

70. The center of the circumscribed circle of a triangle lies on the perpendicular bisectors of the sides. Use this fact to find the center of the circle that circumscribes the triangle with vertices $(0,4)$, $(2,0)$, and $(4,6)$.

## Hint

Equate the squared distances from the center $(h,k)$ to the three vertices.

## Solution

Let the center be $(h,k)$. Equal distances to $(0,4)$ and $(2,0)$:

$$h^2+(k-4)^2=(h-2)^2+k^2 \Rightarrow -8k+16=-4h+4 \Rightarrow h-2k=-3$$

Equal distances to $(2,0)$ and $(4,6)$:

$$(h-2)^2+k^2=(h-4)^2+(k-6)^2 \Rightarrow -4h+4=-8h+16-12k+36 \Rightarrow h+3k=12$$

Solving $h=2k-3$ with $h+3k=12$ gives $k=3$ and $h=3$. The center is $(3,3)$, and the radius is

$$r=\sqrt{(3-0)^2+(3-4)^2}=\sqrt{10}$$
