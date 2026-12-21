---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 11
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Consider the sequence of Leslie matrices
$$L_2=\begin{bmatrix} a & ap \\ b & 0 \end{bmatrix},\quad L_3=\begin{bmatrix} a & ap & ap^{2} \\ b & 0 & 0 \\ 0 & b & 0 \end{bmatrix},\quad L_4=\begin{bmatrix} a & ap & ap^{2} & ap^{3} \\ b & 0 & 0 & 0 \\ 0 & b & 0 & 0 \\ 0 & 0 & b & 0 \end{bmatrix},$$
$$L_5=\begin{bmatrix} a & ap & ap^{2} & ap^{3} & ap^{4} \\ b & 0 & 0 & 0 & 0 \\ 0 & b & 0 & 0 & 0 \\ 0 & 0 & b & 0 & 0 \\ 0 & 0 & 0 & b & 0 \end{bmatrix},\ldots$$
$$L_n=\begin{bmatrix} a & ap & ap^{2} & \cdots & ap^{n-2} & ap^{n-1} \\ b & 0 & 0 & \cdots & 0 & 0 \\ 0 & b & 0 & \cdots & 0 & 0 \\ 0 & 0 & b & \cdots & 0 & 0 \\ \vdots & \vdots & \vdots & & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & b & 0 \end{bmatrix}$$
where $0<p<1$, $0<b<1$, and $1<a$.

(a) Choose a value for $n$ (say, $n=8$). For various values of $a$, $b$, and $p$, use a computer to determine the dominant eigenvalue of $L_n$, and then compare your results to the value of $a+bp$.

(b) Show that
$$p_n(\lambda)=|\lambda I_n-L_n|=\lambda^{n}-a\frac{\lambda^{n}-(bp)^{n}}{\lambda-bp}$$
which means that the eigenvalues of $L_n$ must satisfy
$$\lambda^{n+1}-(a+bp)\lambda^{n}+a(bp)^{n}=0.$$

(c) Can you now provide a rough proof to explain the fact that $\lambda_1\simeq a+bp$?

## Hint

For a Leslie matrix with $a_k=ap^{k-1}$ and $b_k=b$, use the formula of Exercise 2 and sum the geometric series.

## Solution

(a) For $n=8$, $a=3$, $b=1/2$, $p=1/3$ the dominant eigenvalue (computed numerically from the characteristic polynomial) is about $3.1669$, while $a+bp=3+1/6=3.1667$. For $a=2$, $b=1/3$, $p=1/2$ it is about $2.1666$, while $a+bp=2+1/6=2.1667$. The two agree to several decimals.

(b) From Exercise 2,
$$p_n(\lambda)=\lambda^{n}-a\lambda^{n-1}-ap\,b\lambda^{n-2}-ap^{2}b^{2}\lambda^{n-3}-\cdots-ap^{n-1}b^{n-1}.$$
Factoring,
$$p_n(\lambda)=\lambda^{n}-a\sum_{k=0}^{n-1}p^{k}b^{k}\lambda^{n-1-k}=\lambda^{n}-a\frac{\lambda^{n}-(bp)^{n}}{\lambda-bp},$$
by the geometric series. Multiplying by $\lambda-bp$,
$$\lambda^{n}(\lambda-bp)-a(\lambda^{n}-(bp)^{n})=\lambda^{n+1}-(a+bp)\lambda^{n}+a(bp)^{n}.$$
So the eigenvalues satisfy $\lambda^{n+1}-(a+bp)\lambda^{n}+a(bp)^{n}=0$.

(c) Divide by $\lambda^{n}$:
$$\lambda-(a+bp)+a\left(\frac{bp}{\lambda}\right)^{n}=0.$$
If $|\lambda|>bp$ then $(bp/\lambda)^{n}\to 0$ as $n\to\infty$, so the roots approach the roots of $\lambda-(a+bp)=0$, namely $\lambda\simeq a+bp$. Since $a>1$ and $bp<1$ give $a+bp>bp$, the dominant eigenvalue satisfies $\lambda_1\simeq a+bp$ for large $n$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q65.py` checks the characteristic polynomial formula symbolically and compares the numerically computed dominant eigenvalue with $a+bp$.
