---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, compute $p(A)$ for the given matrix $A$ and the following polynomials.
(a) $p(x)=x-2$ (b) $p(x)=2x^2-x+1$ (c) $p(x)=x^3-2x+1$

$$A=\begin{bmatrix}2&0\\4&1\end{bmatrix}$$

## Hint

Substitute $A$ for $x$ and replace the constant term $c$ by $cI$.

## Solution

With $A=\begin{bmatrix}2&0\\4&1\end{bmatrix}$, $A^2=\begin{bmatrix}4&0\\12&1\end{bmatrix}$, $A^3=\begin{bmatrix}8&0\\28&1\end{bmatrix}$.

(a) $p(A)=A-2I=\begin{bmatrix}0&0\\4&-1\end{bmatrix}$.

(b) $p(A)=2A^2-A+I=\begin{bmatrix}8&0\\24&2\end{bmatrix}-\begin{bmatrix}2&0\\4&1\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}7&0\\20&2\end{bmatrix}$.

(c) $p(A)=A^3-2A+I=\begin{bmatrix}8&0\\28&1\end{bmatrix}-\begin{bmatrix}4&0\\8&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}5&0\\20&0\end{bmatrix}$.
