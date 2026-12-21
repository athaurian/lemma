---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

In the section on autosomal recessive diseases, find the eigenvalues and eigenvectors of the matrix $M$ and verify Equation (7).

## Hint

The matrix is $M=\begin{bmatrix} 1 & 1/2 \\ 0 & 1/2 \end{bmatrix}$, upper triangular, so its eigenvalues are its diagonal entries.

## Solution

The matrix of the section is
$$M=\begin{bmatrix} 1 & 1/2 \\ 0 & 1/2 \end{bmatrix}.$$
Being upper triangular, it has eigenvalues $\lambda_1=1$ and $\lambda_2=1/2$.

For $\lambda_1=1$: $(M-I)\mathbf{x}=\begin{bmatrix} 0 & 1/2 \\ 0 & -1/2 \end{bmatrix}\mathbf{x}=\mathbf{0}$ gives $y=0$, so $\mathbf{e}_1=\begin{bmatrix} 1 \\ 0 \end{bmatrix}$.
For $\lambda_2=1/2$: $(M-\frac{1}{2}I)\mathbf{x}=\begin{bmatrix} 1/2 & 1/2 \\ 0 & 0 \end{bmatrix}\mathbf{x}=\mathbf{0}$ gives $x+y=0$, so $\mathbf{e}_2=\begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

With $P=[\mathbf{e}_1\mid\mathbf{e}_2]=\begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}$ and $P^{-1}=P$, we get $M^{n}=PD^{n}P^{-1}$:
$$M^{n}=\begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & (1/2)^{n} \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix}=\begin{bmatrix} 1 & 1-(1/2)^{n} \\ 0 & (1/2)^{n} \end{bmatrix}.$$
Applying this to $\mathbf{x}^{(0)}=\begin{bmatrix} a_0 \\ b_0 \end{bmatrix}$ and using $a_0+b_0=1$,
$$a_n=a_0+\left(1-\left(\frac{1}{2}\right)^{n}\right)b_0=1-\left(\frac{1}{2}\right)^{n}b_0, \qquad b_n=\left(\frac{1}{2}\right)^{n}b_0,$$
which is Equation (7).

## Rubric Notes

Official answer key: eigenvalues $\lambda_1=1$ and $\lambda_2=1/2$. Eigenvectors $\mathbf{e}_1=\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\mathbf{e}_2=\begin{bmatrix} 1 \\ -1 \end{bmatrix}$.
