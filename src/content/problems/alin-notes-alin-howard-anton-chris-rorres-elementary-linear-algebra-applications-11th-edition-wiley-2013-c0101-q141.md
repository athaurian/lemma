---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6$$

$$\begin{vmatrix} d & e & f \\ g & h & i \\ a & b & c \end{vmatrix}$$

## Hint

Count the row interchanges that turn the given matrix into this one.

## Solution

Starting from $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$, interchange rows 1 and 2 and then rows 2 and 3:
$$\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix} \to \begin{bmatrix} d & e & f \\ a & b & c \\ g & h & i \end{bmatrix} \to \begin{bmatrix} d & e & f \\ g & h & i \\ a & b & c \end{bmatrix}.$$
Two interchanges multiply the determinant by $(-1)^2 = 1$, so the determinant is unchanged:
$$\begin{vmatrix} d & e & f \\ g & h & i \\ a & b & c \end{vmatrix} = -6.$$

## Rubric Notes

Official answer (Answers to Exercises, page 748): $-6$.
