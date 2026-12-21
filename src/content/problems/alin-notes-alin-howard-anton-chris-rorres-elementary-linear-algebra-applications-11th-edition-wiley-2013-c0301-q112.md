---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

23. We know from Table 1 that similar matrices have the same rank. Show that the converse is false by showing that the matrices
$$A=\begin{bmatrix}1&0\\0&0\end{bmatrix}\quad\text{and}\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$$
have the same rank but are not similar. [Suggestion: If they were similar, then there would be an invertible $2\times 2$ matrix $P$ for which $AP=PB$. Show that there is no such matrix.]

## Hint

Write $P=\begin{bmatrix}p&q\\r&s\end{bmatrix}$ and compare the entries of $AP$ and $PB$.

## Solution

Both matrices have rank $1$, since each has exactly one nonzero row.

Suppose, to the contrary, that $A$ and $B$ were similar. Then there would be an invertible $P=\begin{bmatrix}p&q\\r&s\end{bmatrix}$ with $AP=PB$. But
$$AP=\begin{bmatrix}1&0\\0&0\end{bmatrix}\begin{bmatrix}p&q\\r&s\end{bmatrix}=\begin{bmatrix}p&q\\0&0\end{bmatrix},$$
while
$$PB=\begin{bmatrix}p&q\\r&s\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&p\\0&r\end{bmatrix}.$$
Equating entries gives $p=0$, $q=p=0$ and $r=0$, so $P=\begin{bmatrix}0&0\\0&s\end{bmatrix}$, which is singular. This contradicts the assumption that $P$ is invertible. Hence $A$ and $B$ are not similar. (Equivalently, their eigenvalues differ: $A$ has eigenvalues $1,0$, while $B$ has eigenvalues $0,0$.)
