---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 695 / book p. 681)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

Suppose that a certain animal population is divided into two age classes and has a Leslie matrix
$$L=\begin{bmatrix} 1 & 3/2 \\ 1/2 & 0 \end{bmatrix}.$$

(a) Calculate the positive eigenvalue $\lambda_1$ of $L$ and the corresponding eigenvector $\mathbf{x}_1$.

(b) Beginning with the initial age distribution vector
$$\mathbf{x}^{(0)}=\begin{bmatrix} 100 \\ 0 \end{bmatrix}$$
calculate $\mathbf{x}^{(1)}$, $\mathbf{x}^{(2)}$, $\mathbf{x}^{(3)}$, $\mathbf{x}^{(4)}$, and $\mathbf{x}^{(5)}$, rounding off to the nearest integer when necessary.

(c) Calculate $\mathbf{x}^{(6)}$ using the exact formula $\mathbf{x}^{(6)}=L\mathbf{x}^{(5)}$ and using the approximation formula $\mathbf{x}^{(6)}\simeq\lambda_1\mathbf{x}^{(5)}$.

## Hint

Solve $\det(\lambda I-L)=0$ for the eigenvalue, then iterate $\mathbf{x}^{(k)}=L\mathbf{x}^{(k-1)}$.

## Solution

(a) $\det(\lambda I-L)=\lambda^{2}-\lambda-\frac{3}{4}=(\lambda-\frac{3}{2})(\lambda+\frac{1}{2})$, so the positive eigenvalue is $\lambda_1=\frac{3}{2}$. An eigenvector is obtained from $(L-\frac{3}{2}I)\mathbf{x}=\mathbf{0}$, giving $\mathbf{x}_1=\begin{bmatrix} 1 \\ 1/3 \end{bmatrix}$.

(b) Iterating with $\mathbf{x}^{(0)}=\begin{bmatrix} 100 \\ 0 \end{bmatrix}$:
$$\mathbf{x}^{(1)}=\begin{bmatrix} 100 \\ 50 \end{bmatrix},\quad \mathbf{x}^{(2)}=\begin{bmatrix} 175 \\ 50 \end{bmatrix},\quad \mathbf{x}^{(3)}=\begin{bmatrix} 250 \\ 88 \end{bmatrix},\quad \mathbf{x}^{(4)}=\begin{bmatrix} 382 \\ 125 \end{bmatrix},\quad \mathbf{x}^{(5)}=\begin{bmatrix} 570 \\ 191 \end{bmatrix}$$
(entries rounded).

(c) Exact: $L\mathbf{x}^{(5)}=\begin{bmatrix} 570+286.5 \\ 285 \end{bmatrix}=\begin{bmatrix} 856.5 \\ 285 \end{bmatrix}\approx\begin{bmatrix} 857 \\ 285 \end{bmatrix}$.
Approximate: $\lambda_1\mathbf{x}^{(5)}=\frac{3}{2}\begin{bmatrix} 570 \\ 191 \end{bmatrix}=\begin{bmatrix} 855 \\ 286.5 \end{bmatrix}\approx\begin{bmatrix} 855 \\ 287 \end{bmatrix}$.
The two agree well, showing that for large $k$ the vector grows by roughly the factor $\lambda_1$ each step.

## Rubric Notes

Official answer key: (a) $\lambda_1=3/2$, $\mathbf{x}_1=\begin{bmatrix} 1 \\ 1/3 \end{bmatrix}$. (b) $\mathbf{x}^{(1)}\approx\begin{bmatrix} 100 \\ 50 \end{bmatrix}$, $\mathbf{x}^{(2)}\approx\begin{bmatrix} 175 \\ 50 \end{bmatrix}$, $\mathbf{x}^{(3)}\approx\begin{bmatrix} 250 \\ 88 \end{bmatrix}$, $\mathbf{x}^{(4)}\approx\begin{bmatrix} 382 \\ 125 \end{bmatrix}$, $\mathbf{x}^{(5)}\approx\begin{bmatrix} 570 \\ 191 \end{bmatrix}$. (c) $\mathbf{x}^{(6)}\approx L\mathbf{x}^{(5)}=\begin{bmatrix} 857 \\ 285 \end{bmatrix}$, $\mathbf{x}^{(6)}\approx\lambda_1\mathbf{x}^{(5)}=\begin{bmatrix} 855 \\ 287 \end{bmatrix}$.
