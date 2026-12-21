---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
has_diagram: true
---

## Problem

All of the results in this section can be extended to $\mathbb{R}^{n}$. Compute the Hausdorff dimension of the unit cube in $\mathbb{R}^{3}$ (see Figure Ex-9). Given that the topological dimension of the unit cube is 3, determine whether it is a fractal. [Hint: Express the unit cube as the union of eight smaller congruent nonoverlapping cubes.]

![Unit cube with coordinate axes x, y and z](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q09-fig1.svg)

## Hint

Eight cubes of side $1/2$ fill the unit cube. Use $k s^{d}=1$ with $k=8$ and $s=1/2$.

## Solution

Dividing the unit cube into eight congruent nonoverlapping cubes of side $s=1/2$ gives $k=8$ copies of itself. Equation (2) gives
$$8\left(\frac{1}{2}\right)^{d}=1 \implies 2^{3-d}=1 \implies d=\frac{\ln 8}{\ln 2}=3.$$
The Hausdorff dimension equals the topological dimension $3$, so the unit cube is **not** a fractal.

## Rubric Notes

Official answer key: $d_H(S)=\ln(8)/\ln(2)=3$. The cube is not a fractal.
