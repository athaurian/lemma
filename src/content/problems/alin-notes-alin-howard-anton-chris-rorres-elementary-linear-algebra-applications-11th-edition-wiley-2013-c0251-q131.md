---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 131
question_label: "4.10 Exercise 25"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, let $T_A: \mathbb{R}^4 \to \mathbb{R}^3$ be multiplication by $A$. Find a basis for the kernel of $T_A$, and then find a basis for the range of $T_A$ that consists of column vectors of $A$.

$$A = \begin{bmatrix} 1 & 2 & -1 & -2 \\ -3 & 1 & 3 & 4 \\ -3 & 8 & 4 & 2 \end{bmatrix}$$

## Hint

Reduce $A$: the non-pivot columns give parameters for the kernel, and the pivot columns of $A$ form the range basis.

## Solution

The reduced row echelon form is

$\begin{bmatrix} 1 & 0 & 0 & -\tfrac{10}{7} \\ 0 & 1 & 0 & -\tfrac{2}{7} \\ 0 & 0 & 1 & 0 \end{bmatrix}$

with pivots in columns 1, 2, and 3. The fourth column is free: $\mathbf{x} = t\left(\tfrac{10}{7}, \tfrac{2}{7}, 0, 1\right)$.

A kernel basis is $\{(10, 2, 0, 7)\}$.

A range basis from the columns of $A$ is the set of pivot columns:

$\{(1, -3, -3),\ (2, 1, 8),\ (-1, 3, 4)\} = \{(1, -3, -3),\ (2, 1, 8),\ (-2, 4, 2)\}.$
