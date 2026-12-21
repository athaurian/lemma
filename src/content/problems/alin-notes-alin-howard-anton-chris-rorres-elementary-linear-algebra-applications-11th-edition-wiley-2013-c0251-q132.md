---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 132
question_label: "4.10 Exercise 26"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, let $T_A: \mathbb{R}^4 \to \mathbb{R}^3$ be multiplication by $A$. Find a basis for the kernel of $T_A$, and then find a basis for the range of $T_A$ that consists of column vectors of $A$.

$$A = \begin{bmatrix} 1 & 1 & 0 & 1 \\ -2 & 4 & 2 & 2 \\ -1 & 8 & 3 & 5 \end{bmatrix}$$

## Hint

Reduce $A$ and read the free columns for the kernel, the pivot columns for the range.

## Solution

The reduced row echelon form is

$$\begin{bmatrix} 1 & 0 & -\tfrac{1}{3} & \tfrac{1}{3} \\ 0 & 1 & \tfrac{1}{3} & \tfrac{2}{3} \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

with pivots in columns 1 and 2. Columns 3 and 4 are free, giving $x_1 = \tfrac{1}{3}x_3 - \tfrac{1}{3}x_4$ and $x_2 = -\tfrac{1}{3}x_3 - \tfrac{2}{3}x_4$.

A kernel basis is $\{(1, -1, 3, 0),\ (-1, -2, 0, 3)\}$.

A range basis from the columns of $A$ is $\{(1, -2, -1),\ (1, 4, 8)\}$.
