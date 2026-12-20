---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q246"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

Use Cramer's rule to solve for $x'$ and $y'$ in terms of $x$ and $y$.

$$x = \tfrac{3}{5}x' - \tfrac{4}{5}y'$$
$$y = \tfrac{4}{5}x' + \tfrac{3}{5}y'$$

## Hint

Treat $x'$ and $y'$ as the unknowns and read the coefficient matrix from the two equations.

## Solution

The system in the unknowns $x'$ and $y'$ has coefficient matrix

$$M = \begin{bmatrix} \tfrac{3}{5} & -\tfrac{4}{5} \\[2pt] \tfrac{4}{5} & \tfrac{3}{5} \end{bmatrix}, \qquad \det(M) = \tfrac{9}{25} + \tfrac{16}{25} = 1.$$

By Cramer's rule,

$$x' = \frac{\begin{vmatrix} x & -\tfrac{4}{5} \\[2pt] y & \tfrac{3}{5} \end{vmatrix}}{1} = \tfrac{3}{5}x + \tfrac{4}{5}y,$$

$$y' = \frac{\begin{vmatrix} \tfrac{3}{5} & x \\[2pt] \tfrac{4}{5} & y \end{vmatrix}}{1} = \tfrac{3}{5}y - \tfrac{4}{5}x.$$

## Rubric Notes

Official answer key: $x' = \tfrac{3}{5}x + \tfrac{4}{5}y$, $y' = \tfrac{3}{5}y - \tfrac{4}{5}x$.
