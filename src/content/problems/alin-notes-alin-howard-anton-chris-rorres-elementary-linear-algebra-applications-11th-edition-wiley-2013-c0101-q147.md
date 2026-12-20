---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 21
question_label: "21"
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

$$\begin{vmatrix} 3a & 3b & 3c \\ d & e & f \\ g-4d & h-4e & i-4f \end{vmatrix}$$

## Hint

Factor $3$ out of row 1, then add four times row 2 to row 3.

## Solution

Factor $3$ out of row 1, then apply $R_3 \leftarrow R_3 + 4R_2$ (no change in the determinant):
$$\begin{vmatrix} 3a & 3b & 3c \\ d & e & f \\ g-4d & h-4e & i-4f \end{vmatrix} = 3\begin{vmatrix} a & b & c \\ d & e & f \\ g-4d & h-4e & i-4f \end{vmatrix} = 3\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 3(-6) = -18.$$

## Rubric Notes

Official answer (Answers to Exercises, page 748): $-18$.
