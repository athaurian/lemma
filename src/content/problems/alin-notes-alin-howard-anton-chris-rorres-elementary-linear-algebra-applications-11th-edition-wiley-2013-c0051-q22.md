---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

A matrix $B$ is said to be a *square root* of a matrix $A$ if $BB=A$.

(a) Find two square roots of $A=\begin{bmatrix}2&2\\2&2\end{bmatrix}$.

(b) How many different square roots can you find of $A=\begin{bmatrix}5&0\\0&9\end{bmatrix}$?

(c) Do you think that every $2\times2$ matrix has at least one square root? Explain your reasoning.

## Hint

For (a) try constant matrices. For (b) try diagonal roots. For (c) look for a nilpotent matrix with no root.

## Solution

(a) Both $B_1=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ and $B_2=\begin{bmatrix}-1&-1\\-1&-1\end{bmatrix}$ satisfy $BB=A$. In fact these are the only two.

(b) Four: $\begin{bmatrix}\sqrt5&0\\0&3\end{bmatrix}$, $\begin{bmatrix}\sqrt5&0\\0&-3\end{bmatrix}$, $\begin{bmatrix}-\sqrt5&0\\0&3\end{bmatrix}$, $\begin{bmatrix}-\sqrt5&0\\0&-3\end{bmatrix}$.

(c) No. The matrix $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ has no square root. If $B=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ satisfied $B^2=A$, then
$$B^2=\begin{bmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{bmatrix}=\begin{bmatrix}0&1\\0&0\end{bmatrix}.$$
From $a^2+bc=0=d^2+bc$ we get $a=\pm d$. If $a=d$, then $2ab=1$ and $2ac=0$ give $c=0$, then $a^2=0$, contradicting $2ab=1$. If $a=-d$, then $b(a+d)=0\neq1$. So no $B$ exists.
