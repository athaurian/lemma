---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 62
question_label: "T3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q94.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 66 / book p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

The *Fibonacci sequence* (named for the Italian mathematician Leonardo Fibonacci 1170-1250) is
$$0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ 55,\ 89,\ 144,\ \ldots$$
the terms of which are commonly denoted as
$$F_0,\ F_1,\ F_2,\ F_3,\ \ldots,\ F_n,\ \ldots$$
After the initial terms $F_0=0$ and $F_1=1$, each term is the sum of the previous two, that is,
$$F_n=F_{n-1}+F_{n-2}$$
Confirm that if
$$Q=\begin{bmatrix}F_2&F_1\\F_1&F_0\end{bmatrix}=\begin{bmatrix}1&1\\1&0\end{bmatrix}$$
then
$$Q^n=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_0\end{bmatrix}$$

## Hint

Use induction and the recursion $F_{n+1}=F_n+F_{n-1}$.

## Solution

For $n=1$ the formula reads $Q=\begin{bmatrix}F_2&F_1\\F_1&F_0\end{bmatrix}$, which is true. Assume $Q^n=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}$. Then
$$Q^{n+1}=Q^nQ=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}\begin{bmatrix}1&1\\1&0\end{bmatrix}=\begin{bmatrix}F_{n+1}+F_n&F_{n+1}\\F_n+F_{n-1}&F_n\end{bmatrix}=\begin{bmatrix}F_{n+2}&F_{n+1}\\F_{n+1}&F_n\end{bmatrix}.$$
This proves
$$Q^n=\begin{bmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{bmatrix}.$$
[Verification Note: the printed lower right entry $F_0$ is correct only for $n=1$ (since $F_0=0$ but $Q^2$ has lower right entry $1=F_1$). The general formula has $F_{n-1}$ there.]
