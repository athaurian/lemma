---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q115.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find the inverse of each of the following $4\times4$ matrices, where $k_1$, $k_2$, $k_3$, $k_4$, and $k$ are all nonzero.

(a) $\begin{bmatrix}k_1&0&0&0\\0&k_2&0&0\\0&0&k_3&0\\0&0&0&k_4\end{bmatrix}$

(b) $\begin{bmatrix}k&1&0&0\\0&1&0&0\\0&0&k&1\\0&0&0&1\end{bmatrix}$

## Hint

For a diagonal matrix invert each diagonal entry. For (b) invert each $2\times2$ block.

## Solution

(a)
$$\begin{bmatrix}\frac{1}{k_1}&0&0&0\\0&\frac{1}{k_2}&0&0\\0&0&\frac{1}{k_3}&0\\0&0&0&\frac{1}{k_4}\end{bmatrix}$$

(b) The matrix is block diagonal with two copies of $\begin{bmatrix}k&1\\0&1\end{bmatrix}$, whose inverse is $\begin{bmatrix}\frac1k&-\frac1k\\0&1\end{bmatrix}$. Hence
$$\begin{bmatrix}\frac1k&-\frac1k&0&0\\0&1&0&0\\0&0&\frac1k&-\frac1k\\0&0&0&1\end{bmatrix}$$
