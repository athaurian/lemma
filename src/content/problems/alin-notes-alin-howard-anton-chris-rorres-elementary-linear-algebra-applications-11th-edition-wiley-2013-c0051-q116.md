---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q116.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find the inverse of each of the following $4\times4$ matrices, where $k_1$, $k_2$, $k_3$, $k_4$, and $k$ are all nonzero.

(a) $\begin{bmatrix}0&0&0&k_1\\0&0&k_2&0\\0&k_3&0&0\\k_4&0&0&0\end{bmatrix}$

(b) $\begin{bmatrix}k&0&0&0\\1&k&0&0\\0&1&k&0\\0&0&1&k\end{bmatrix}$

## Hint

In (a) the nonzero entries lie on the anti-diagonal. In (b) use the formula $I-(N)$ with $N$ the subdiagonal shift.

## Solution

(a)
$$\begin{bmatrix}0&0&0&\frac{1}{k_4}\\0&0&\frac{1}{k_3}&0\\0&\frac{1}{k_2}&0&0\\\frac{1}{k_1}&0&0&0\end{bmatrix}$$

(b) Writing $A=k\left(I+\frac1kS\right)$ where $S$ is the subdiagonal shift with $S^4=0$,
$$A^{-1}=\frac1k\left(I-\frac1kS+\frac1{k^2}S^2-\frac1{k^3}S^3\right)=\begin{bmatrix}\frac1k&0&0&0\\-\frac{1}{k^2}&\frac1k&0&0\\\frac{1}{k^3}&-\frac{1}{k^2}&\frac1k&0\\-\frac{1}{k^4}&\frac{1}{k^3}&-\frac{1}{k^2}&\frac1k\end{bmatrix}.$$
