---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q210.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: false
---

## Problem

49. The points $(2,3)$, $(6,3)$, $(6,-1)$, and $(2,-1)$ are corners of a square. Find the equations of the inscribed and circumscribed circles.

## Hint

The center is the center of the square. The inscribed radius is half the side, the circumscribed radius is half the diagonal.

## Solution

The center is the midpoint of a diagonal, say of $(2,3)$ and $(6,-1)$:

$$(h,k)=\left(\frac{2+6}{2},\frac{3+(-1)}{2}\right)=(4,1)$$

The side length is $6-2=4$, so the inscribed circle has radius $2$:

$$(x-4)^2+(y-1)^2=4$$

The circumscribed circle passes through the corners, so its radius is the distance from $(4,1)$ to $(6,3)$:

$$r=\sqrt{(6-4)^2+(3-1)^2}=\sqrt{8}=2\sqrt{2}$$

$$(x-4)^2+(y-1)^2=8$$
