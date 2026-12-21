---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 23"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 326
    excerpt: 'We know from Table 1 that similar matrices have the same rank. Show that the converse is false by showing that the matrices $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ have the same rank but are not similar. [Suggestion: If they were similar, then there would be an invertible $2\times 2$ matrix $P$ for which $AP=PB$. Show that there is no such matrix.]'
has_diagram: false
---

## Problem

24. We know from Table 1 that similar matrices have the same eigenvalues. Use the method of Exercise 23 to show that the converse is false by showing that the matrices
$$A=\begin{bmatrix}1&1\\0&1\end{bmatrix}\quad\text{and}\quad B=\begin{bmatrix}1&0\\0&1\end{bmatrix}$$
have the same eigenvalues but are not similar.

## Hint

Both matrices have the single eigenvalue $1$. Suppose $AP=PB$ and show that this forces $P$ to be singular.

## Solution

The characteristic polynomial of $A$ is $(\lambda-1)^2$ and that of $B$ is also $(\lambda-1)^2$, so both matrices have the eigenvalue $1$ with algebraic multiplicity $2$.

Suppose they were similar. Then there would be an invertible $P=\begin{bmatrix}p&q\\r&s\end{bmatrix}$ with $AP=PB$. Since $B=I$,
$$AP=P \implies (A-I)P=0.$$
Now $A-I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, so
$$(A-I)P=\begin{bmatrix}0&1\\0&0\end{bmatrix}\begin{bmatrix}p&q\\r&s\end{bmatrix}=\begin{bmatrix}r&s\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}.$$
Hence $r=s=0$, and $P=\begin{bmatrix}p&q\\0&0\end{bmatrix}$ is singular, a contradiction. Therefore $A$ and $B$ are not similar.
