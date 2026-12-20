---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Give an example of two $2\times2$ matrices such that
$$(A+B)(A-B)\neq A^2-B^2$$

(b) State a valid formula for multiplying out
$$(A+B)(A-B)$$

(c) What condition can you impose on $A$ and $B$ that will allow you to write $(A+B)(A-B)=A^2-B^2$?

## Hint

Expand $(A+B)(A-B)$ without assuming that $AB=BA$.

## Solution

(a) Take $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. Then $(A+B)(A-B)=\begin{bmatrix}1&1\\0&0\end{bmatrix}\begin{bmatrix}1&-1\\0&0\end{bmatrix}=\begin{bmatrix}1&-1\\0&0\end{bmatrix}$, while $A^2-B^2=\begin{bmatrix}1&0\\0&0\end{bmatrix}-\begin{bmatrix}0&0\\0&0\end{bmatrix}=\begin{bmatrix}1&0\\0&0\end{bmatrix}$.

(b) $(A+B)(A-B)=A^2-AB+BA-B^2$.

(c) If $A$ and $B$ commute, that is $AB=BA$, then $-AB+BA=0$ and $(A+B)(A-B)=A^2-B^2$.
