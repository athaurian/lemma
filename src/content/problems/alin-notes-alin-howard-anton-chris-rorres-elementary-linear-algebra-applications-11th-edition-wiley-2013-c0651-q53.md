---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 10
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files: []
---

## Problem

(a) Use a computer to verify that the eigenvalues and eigenvectors of
$$M=\begin{bmatrix} 1 & 1/4 & 0 & 0 & 0 & 0 \\ 0 & 1/4 & 0 & 1 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1/4 & 0 \\ 0 & 1/4 & 0 & 0 & 0 & 0 \\ 0 & 1/4 & 1 & 0 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1/4 & 1 \end{bmatrix}$$
as given in the text are correct.

(b) Starting with $\mathbf{x}^{(n)}=M\mathbf{x}^{(n-1)}$ and the assumption that
$$\lim_{n\to\infty}\mathbf{x}^{(n)}=\mathbf{x}$$
exists, we must have
$$\lim_{n\to\infty}\mathbf{x}^{(n)}=M\lim_{n\to\infty}\mathbf{x}^{(n-1)} \quad\text{or}\quad \mathbf{x}=M\mathbf{x}.$$
This suggests that $\mathbf{x}$ can be solved directly using the equation $(M-I)\mathbf{x}=\mathbf{0}$. Use a computer to solve the equation $\mathbf{x}=M\mathbf{x}$, where
$$\mathbf{x}=\begin{bmatrix} a \\ b \\ c \\ d \\ e \\ f \end{bmatrix}$$
and $a+b+c+d+e+f=1$; compare your results to Equation (13). Explain why the solution to $(M-I)\mathbf{x}=\mathbf{0}$ along with $a+b+c+d+e+f=1$ is not specific enough to determine $\lim_{n\to\infty}\mathbf{x}^{(n)}$.

Then, from Equation (12) and
$$\lim_{n\to\infty}D^{n}=\begin{bmatrix} 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$
use a computer to show that
$$\lim_{n\to\infty}M^{n}=\begin{bmatrix} 1 & 2/3 & 1/3 & 2/3 & 1/3 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1/3 & 2/3 & 1/3 & 2/3 & 1 \end{bmatrix}.$$

(c) Use a computer to calculate $M^{n}$ for $n=10,20,30,40,50,60,70$, and then compare your results to the limit in part (b).

## Hint

$M$ is diagonalizable with eigenvalues $1,1,\frac{1}{2},-\frac{1}{2},\frac{1\pm\sqrt{5}}{4}$. The eigenvalue $1$ is repeated, so $\mathbf{x}=M\mathbf{x}$ has a one-parameter family of solutions.

## Solution

(a) The characteristic polynomial factors as
$$(\lambda-1)^{2}\left(\lambda-\frac{1}{2}\right)\left(\lambda+\frac{1}{2}\right)\left(\lambda-\frac{1+\sqrt{5}}{4}\right)\left(\lambda-\frac{1-\sqrt{5}}{4}\right),$$
so the eigenvalues are indeed $1,1,\frac{1}{2},-\frac{1}{2},\frac{1+\sqrt{5}}{4},\frac{1-\sqrt{5}}{4}$. Multiplying $M$ by the eigenvectors printed in the text returns the corresponding eigenvalue times the eigenvector.

(b) Solving $M\mathbf{x}=\mathbf{x}$ gives $b=c=d=e=0$ and $a+f=1$, so the solutions are
$$\mathbf{x}=\begin{bmatrix} t \\ 0 \\ 0 \\ 0 \\ 0 \\ 1-t \end{bmatrix}.$$
Equation (13) gives a specific limit for each initial vector, for example $(2/3,0,0,0,0,1/3)$ for $\mathbf{x}^{(0)}=(0,1,0,0,0,0)$. The stationary equation only determines that the limit lies in this family: because the eigenvalue $1$ has multiplicity $2$, the coefficient of the second eigenvector (which also has eigenvalue $1$) depends on $\mathbf{x}^{(0)}$ and is not determined by $M\mathbf{x}=\mathbf{x}$ and the sum condition.

Using the diagonalization,
$$\lim_{n\to\infty}M^{n}=P\begin{bmatrix} 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}P^{-1}=\begin{bmatrix} 1 & 2/3 & 1/3 & 2/3 & 1/3 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1/3 & 2/3 & 1/3 & 2/3 & 1 \end{bmatrix},$$
whose first row reproduces Equation (13).

(c) With $\mathbf{x}^{(0)}=\frac{1}{6}(1,1,1,1,1,1)^{T}$:

| $n$ | 10 | 20 | 30 | 40 | 50 | 60 | 70 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $a_n$ | .4576 | .4949 | .4994 | .49993 | .499991 | .4999989 | .4999999 |
| $b_n$ | .0324 | .00389 | .000467 | .0000561 | .0000067 | .00000081 | .00000010 |

The vectors approach $(1/2,0,0,0,0,1/2)$, the first row of $\lim M^{n}$ applied to $\mathbf{x}^{(0)}$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q53.py` checks the eigenvalues, the stationary family, the exact limit matrix, and the convergence of $M^{n}\mathbf{x}^{(0)}$.
