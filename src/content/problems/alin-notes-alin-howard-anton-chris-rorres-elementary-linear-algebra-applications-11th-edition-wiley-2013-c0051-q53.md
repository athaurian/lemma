---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, compute $p(A)$ for the given matrix $A$ and the following polynomials.
(a) $p(x)=x-2$ (b) $p(x)=2x^2-x+1$ (c) $p(x)=x^3-2x+1$

$$A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$$

## Hint

Substitute $A$ for $x$ and replace the constant term $c$ by $cI$.

## Solution

With $A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$, $A^2=\begin{bmatrix}11&4\\8&3\end{bmatrix}$, $A^3=\begin{bmatrix}41&15\\30&11\end{bmatrix}$.

(a) $p(A)=A-2I=\begin{bmatrix}1&1\\2&-1\end{bmatrix}$.

(b) $p(A)=2A^2-A+I=\begin{bmatrix}22&8\\16&6\end{bmatrix}-\begin{bmatrix}3&1\\2&1\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}20&7\\14&6\end{bmatrix}$.

(c) $p(A)=A^3-2A+I=\begin{bmatrix}41&15\\30&11\end{bmatrix}-\begin{bmatrix}6&2\\4&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}36&13\\26&10\end{bmatrix}$.
