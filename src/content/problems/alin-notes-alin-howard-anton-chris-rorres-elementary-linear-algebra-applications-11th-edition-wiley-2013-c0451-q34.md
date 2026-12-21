---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

31. Let $A$ be the unitary matrix in Exercise 9, and verify that the conclusions in parts (b) and (c) of Theorem 7.5.3 hold for the vectors $\mathbf{x} = (1+i,\ 2-i)$ and $\mathbf{y} = (1,\ 1-i)$.

## Hint

With $A = \begin{bmatrix} 3/5 & 4i/5 \\ -4/5 & 3i/5 \end{bmatrix}$ compute $A\mathbf{x}$ and $A\mathbf{y}$ and compare $\|A\mathbf{x}\|$ with $\|\mathbf{x}\|$ and $A\mathbf{x}\cdot A\mathbf{y}$ with $\mathbf{x}\cdot\mathbf{y}$.

## Solution

Here $A = \begin{bmatrix} 3/5 & 4i/5 \\ -4/5 & 3i/5 \end{bmatrix}$, so
$$A\mathbf{x} = \begin{bmatrix} \frac35(1+i) + \frac{4i}{5}(2-i) \\[1mm] -\frac45(1+i) + \frac{3i}{5}(2-i) \end{bmatrix} = \begin{bmatrix} \frac{7+11i}{5} \\[1mm] \frac{-1+2i}{5} \end{bmatrix},$$
$$A\mathbf{y} = \begin{bmatrix} \frac35 + \frac{4i}{5}(1-i) \\[1mm] -\frac45 + \frac{3i}{5}(1-i) \end{bmatrix} = \begin{bmatrix} \frac{7+4i}{5} \\[1mm] \frac{-1+3i}{5} \end{bmatrix}.$$

Part (b): $\|A\mathbf{x}\|^2 = \frac{49+121}{25} + \frac{1+4}{25} = \frac{175}{25} = 7$ and $\|\mathbf{x}\|^2 = |1+i|^2 + |2-i|^2 = 2+5 = 7$, so $\|A\mathbf{x}\| = \|\mathbf{x}\|$.

Part (c): using $\mathbf{u}\cdot\mathbf{v} = u_1\overline{v_1} + u_2\overline{v_2}$,
$$A\mathbf{x}\cdot A\mathbf{y} = \frac{(7+11i)(7-4i) + (-1+2i)(-1-3i)}{25} = \frac{(93+49i) + (7+i)}{25} = 4+2i,$$
while
$$\mathbf{x}\cdot\mathbf{y} = (1+i)(1) + (2-i)(1+i) = (1+i) + (3+i) = 4+2i.$$
The two inner products agree.
