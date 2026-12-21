---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q62.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–16, find the eigenvalues and a basis for each eigenspace of the linear operator defined by the stated formula. [Suggestion: Work with the standard matrix for the operator.]

15. $T(x,y)=(x+4y,\,2x+3y)$

## Hint

Write the operator as a matrix acting on column vectors, then solve $\det(\lambda I-A)=0$ and $(\lambda I-A)x=0$.

## Solution

Since $T(1,0)=(1,2)$ and $T(0,1)=(4,3)$, the standard matrix is

$$A=\begin{bmatrix}1&4\\2&3\end{bmatrix}.$$

Then $\det(\lambda I-A)=\begin{vmatrix}\lambda-1&-4\\-2&\lambda-3\end{vmatrix}=(\lambda-1)(\lambda-3)-8=\lambda^2-4\lambda-5=(\lambda-5)(\lambda+1)$, so the eigenvalues are $\lambda=5$ and $\lambda=-1$.

- $\lambda=5$: $A-5I=\begin{bmatrix}-4&4\\2&-2\end{bmatrix}$, so $x_1=x_2$. A basis for the eigenspace is $\left\{\begin{bmatrix}1\\1\end{bmatrix}\right\}$.
- $\lambda=-1$: $A+I=\begin{bmatrix}2&4\\2&4\end{bmatrix}$, so $x_1=-2x_2$. A basis for the eigenspace is $\left\{\begin{bmatrix}-2\\1\end{bmatrix}\right\}$.
