---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q148.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that
$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6$$

$$\begin{vmatrix} 3a & 3b & 3c \\ d & e & f \\ a & b & c \end{vmatrix}$$

## Hint

Row 1 is a multiple of row 3.

## Solution

Factor $3$ out of row 1:
$$\begin{vmatrix} 3a & 3b & 3c \\ d & e & f \\ a & b & c \end{vmatrix} = 3\begin{vmatrix} a & b & c \\ d & e & f \\ a & b & c \end{vmatrix}.$$
The remaining matrix has two identical rows, so it is singular and its determinant is $0$. Hence the determinant is $3 \cdot 0 = 0$.
