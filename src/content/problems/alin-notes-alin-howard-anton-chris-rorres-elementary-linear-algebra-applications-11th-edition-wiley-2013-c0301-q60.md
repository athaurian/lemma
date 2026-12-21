---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q60.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13–14, find the characteristic equation of the matrix by inspection.

13. $\begin{bmatrix}3&0&0\\-2&7&0\\4&8&1\end{bmatrix}$

## Hint

The determinant of a triangular matrix is the product of its diagonal entries.

## Solution

The matrix is lower triangular, so $\lambda I-A=\begin{bmatrix}\lambda-3&0&0\\2&\lambda-7&0\\-4&-8&\lambda-1\end{bmatrix}$ is also lower triangular. Its determinant is the product of the diagonal entries:

$$\det(\lambda I-A)=(\lambda-3)(\lambda-7)(\lambda-1).$$

The characteristic equation is $(\lambda-3)(\lambda-7)(\lambda-1)=0$.
