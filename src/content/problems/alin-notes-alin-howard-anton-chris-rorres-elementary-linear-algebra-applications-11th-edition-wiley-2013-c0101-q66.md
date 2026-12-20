---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Use part (c) of Exercise 22 to show that

$$\frac{dA^{-1}}{dx} = -A^{-1}\frac{dA}{dx}A^{-1}.$$

State all the assumptions you make in obtaining this formula.

## Hint

Differentiate the identity $AA^{-1} = I$ with the product rule of Exercise 22(c), then solve for $\frac{dA^{-1}}{dx}$.

## Solution

Assume that $A = A(x)$ is a square matrix whose entries are differentiable functions of $x$, that $A(x)$ is invertible throughout the interval considered, and that the entries of $A^{-1}$ are differentiable as well (which follows from the formula $A^{-1} = \frac{1}{\det A}\operatorname{adj} A$ when $\det A \ne 0$, since the cofactors are polynomials in the entries).

Differentiate $AA^{-1} = I$ with respect to $x$, using part (c) of Exercise 22 and $\frac{dI}{dx} = 0$:

$$\frac{dA}{dx}A^{-1} + A\frac{dA^{-1}}{dx} = 0.$$

Left-multiplying by $A^{-1}$ gives

$$A^{-1}\frac{dA}{dx}A^{-1} + \frac{dA^{-1}}{dx} = 0,$$

hence

$$\frac{dA^{-1}}{dx} = -A^{-1}\frac{dA}{dx}A^{-1}.$$
