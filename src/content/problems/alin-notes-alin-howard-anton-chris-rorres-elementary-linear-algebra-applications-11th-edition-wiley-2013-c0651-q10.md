---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
has_diagram: true
---

## Problem

The set in $R^{3}$ in Figure Ex-10 is called the **Menger sponge**. It is a self-similar set obtained by drilling out certain square holes from the unit cube. Note that each face of the Menger sponge is a Sierpinski carpet and that the holes in the Sierpinski carpet now run all the way through the Menger sponge. Determine the values of $k$ and $s$ for the Menger sponge and find its Hausdorff dimension. Is the Menger sponge a fractal?

![Menger sponge, a cube with square holes drilled through it](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q10-fig1.svg)

## Hint

Divide the cube into 27 subcubes of side $1/3$ and count how many survive after the middle subcube of each row and column is removed. Then use $k s^{d}=1$.

## Solution

Divide the unit cube into $27$ congruent subcubes of side $1/3$. A subcube survives exactly when at most one of its three coordinates is the middle third, so the seven subcubes with at least two middle coordinates (the six face-center cubes and the central cube) are removed. Hence
$$k=27-7=20, \qquad s=\frac{1}{3}.$$
Equation (2) gives
$$20\left(\frac{1}{3}\right)^{d}=1 \implies d=\frac{\ln 20}{\ln 3}\approx 2.726.$$
The Menger sponge is a curve (its topological dimension is $1$), so its Hausdorff dimension $2.726\ldots$ differs from its topological dimension and the set **is** a fractal.

## Rubric Notes

Official answer key: $k=20$, $s=1/3$, $d_H(S)=\ln(20)/\ln(3)=2.726\ldots$, and the set is a fractal.
