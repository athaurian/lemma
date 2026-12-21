---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 28"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 326
    excerpt: 'Let $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$. Show that (a) $A$ is diagonalizable if $(a-d)^2+4bc>0$. (b) $A$ is not diagonalizable if $(a-d)^2+4bc<0$. [Hint: See Exercise 29 of Section 5.1.]'
has_diagram: false
---

## Problem

29. In the case where the matrix $A$ in Exercise 28 is diagonalizable, find a matrix $P$ that diagonalizes $A$. [Hint: See Exercise 30 of Section 5.1.]

## Hint

When $(a-d)^2+4bc>0$ the eigenvalues $\lambda_1,\lambda_2$ are real and distinct, so any nonzero eigenvector for each can serve as a column of $P$.

## Solution

Let $\Delta=(a-d)^2+4bc>0$, so that
$$\lambda_1=\frac{a+d+\sqrt{\Delta}}{2},\qquad \lambda_2=\frac{a+d-\sqrt{\Delta}}{2}$$
are real and distinct. For each eigenvalue $\lambda_i$, a nonzero vector in $\ker(A-\lambda_i I)$ is an eigenvector. We have
$$(A-\lambda_i I)\begin{bmatrix}b\\ \lambda_i-a\end{bmatrix}=\begin{bmatrix}0\\ cb+(d-\lambda_i)(\lambda_i-a)\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix},$$
because $(a-\lambda_i)(\lambda_i-d)=-bc$, and similarly
$$(A-\lambda_i I)\begin{bmatrix}\lambda_i-d\\ c\end{bmatrix}=\begin{bmatrix}(a-\lambda_i)(\lambda_i-d)+bc\\0\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}.$$
Hence we may take
$$P=\begin{bmatrix}b&b\\ \lambda_1-a&\lambda_2-a\end{bmatrix}\quad\text{if }b\ne 0,$$
which is invertible because $\det P=b(\lambda_2-\lambda_1)\ne 0$, or
$$P=\begin{bmatrix}\lambda_1-d&\lambda_2-d\\ c&c\end{bmatrix}\quad\text{if }b=0\text{ and }c\ne 0,$$
which is invertible because $\det P=c(\lambda_2-\lambda_1)\ne 0$. If $b=c=0$, then $A=\begin{bmatrix}a&0\\0&d\end{bmatrix}$ is already diagonal, so $P=I$ works. In every case
$$P^{-1}AP=\begin{bmatrix}\lambda_1&0\\0&\lambda_2\end{bmatrix}.$$
