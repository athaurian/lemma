---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 14"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 304
    excerpt: 'Various advanced texts in linear algebra prove the following determinant criterion for rank: The rank of a matrix $A$ is $r$ if and only if $A$ has some $r 	imes r$ submatrix with a nonzero determinant, and all square submatrices of larger size have determinant zero. [Note: A submatrix of $A$ is any matrix obtained by deleting rows or columns of $A$. The matrix $A$ itself is also considered to be a submatrix of $A$.]'
has_diagram: false
---

## Problem

Use the result in Exercise 14 above to find the possible ranks for matrices of the form

$$
\begin{bmatrix}
0 & 0 & 0 & 0 & 0 & a_{16} \\
0 & 0 & 0 & 0 & 0 & a_{26} \\
0 & 0 & 0 & 0 & 0 & a_{36} \\
0 & 0 & 0 & 0 & 0 & a_{46} \\
a_{51} & a_{52} & a_{53} & a_{54} & a_{55} & a_{56}
\end{bmatrix}.
$$

## Hint

How many nonzero rows can such a matrix have? Apply the determinant criterion to the $3 \times 3$ submatrices.

## Solution

Let $A$ be such a matrix. Each of the first four rows is a multiple of $(0,0,0,0,0,1)$, so the row space of $A$ is contained in

$$\operatorname{span}\{(0,0,0,0,0,1),\quad (a_{51}, a_{52}, a_{53}, a_{54}, a_{55}, a_{56})\},$$

which has dimension at most $2$. Hence $\operatorname{rank} A \le 2$.

Equivalently, every $3 \times 3$ submatrix has determinant zero. If its three rows are chosen from the first four rows, they are proportional. If they include the fifth row and two of the first four, those two rows are proportional. So by the determinant criterion of Exercise 14 the rank is at most $2$.

The bound is attained:

- all entries zero gives rank $0$
- $a_{16} = 1$ and all other entries zero gives rank $1$
- $a_{16} = 1$, $a_{51} = 1$, and all other entries zero gives rank $2$

Therefore the possible ranks are

$$0, \quad 1, \quad 2.$$
