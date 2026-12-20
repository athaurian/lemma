---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q345"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "5.2 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q345.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of one octant (one-eighth) of the solid region common to two right circular cylinders of radius 1 whose axes intersect at right angles. Hint: Horizontal cross sections are squares. See Figure 15.

## Hint

Take the axes along the $x$ and $y$ axes. In the octant $x,y,z \ge 0$ the solid is $x^2+z^2 \le 1$, $y^2+z^2 \le 1$, and the square at height $z$ has side $\sqrt{1-z^2}$.

## Solution

Let the cylinder axes be the $x$ and $y$ axes, so the solid is $x^2+z^2 \le 1$ and $y^2+z^2 \le 1$. A horizontal slice at height $z$ (perpendicular to the $z$-axis) is the square $0 \le x,y \le \sqrt{1-z^2}$, of area $1-z^2$. Hence
$$V_{\text{octant}} = \int_{0}^{1}(1-z^2)\,dz = \left[z-\frac{z^3}{3}\right]_{0}^{1} = \boxed{\frac{2}{3}}.$$
The full common solid has volume $8\cdot\frac23 = \frac{16}{3}$, as used in Problems 28-31.
