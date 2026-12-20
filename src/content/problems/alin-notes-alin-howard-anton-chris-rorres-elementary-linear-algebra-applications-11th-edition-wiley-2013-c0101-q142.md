---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6$$

$$\begin{vmatrix} g & h & i \\ d & e & f \\ a & b & c \end{vmatrix}$$

## Hint

One interchange of two rows relates this matrix to the given one.

## Solution

Interchanging rows 1 and 3 of $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ produces $\begin{bmatrix} g & h & i \\ d & e & f \\ a & b & c \end{bmatrix}$. One interchange multiplies the determinant by $-1$, so
$$\begin{vmatrix} g & h & i \\ d & e & f \\ a & b & c \end{vmatrix} = -(-6) = 6.$$
