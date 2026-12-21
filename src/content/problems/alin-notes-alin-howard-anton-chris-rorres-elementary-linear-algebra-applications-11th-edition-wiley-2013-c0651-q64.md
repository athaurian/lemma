---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 10
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q64.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Consider the sequence of Leslie matrices
$$L_2=\begin{bmatrix} 0 & a \\ b_1 & 0 \end{bmatrix},\quad L_3=\begin{bmatrix} 0 & 0 & a \\ b_1 & 0 & 0 \\ 0 & b_2 & 0 \end{bmatrix},\quad L_4=\begin{bmatrix} 0 & 0 & 0 & a \\ b_1 & 0 & 0 & 0 \\ 0 & b_2 & 0 & 0 \\ 0 & 0 & b_3 & 0 \end{bmatrix},$$
$$L_5=\begin{bmatrix} 0 & 0 & 0 & 0 & a \\ b_1 & 0 & 0 & 0 & 0 \\ 0 & b_2 & 0 & 0 & 0 \\ 0 & 0 & b_3 & 0 & 0 \\ 0 & 0 & 0 & b_4 & 0 \end{bmatrix},\ldots$$

(a) Use a computer to show that $L_2^2=I_2$, $L_3^3=I_3$, $L_4^4=I_4$, $L_5^5=I_5,\ldots$ for a suitable choice of $a$ in terms of $b_1,b_2,\ldots,b_{n-1}$.

(b) From your results in part (a), conjecture a relationship between $a$ and $b_1,b_2,\ldots,b_{n-1}$ that will make $L_n^n=I_n$, where
$$L_n=\begin{bmatrix} 0 & 0 & 0 & \cdots & 0 & a \\ b_1 & 0 & 0 & \cdots & 0 & 0 \\ 0 & b_2 & 0 & \cdots & 0 & 0 \\ 0 & 0 & b_3 & \cdots & 0 & 0 \\ \vdots & \vdots & \vdots & & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & b_{n-1} & 0 \end{bmatrix}.$$

(c) Determine an expression for $p_n(\lambda)=|\lambda I_n-L_n|$ and use it to show that all eigenvalues of $L_n$ satisfy $|\lambda|=1$ when $a$ and $b_1,b_2,\ldots,b_{n-1}$ are related by the equation determined in part (b).

## Hint

$L_n$ is a Leslie matrix whose only nonzero first-row entry is $a_n=a$. By Exercise 2, $p_n(\lambda)=\lambda^{n}-a b_1b_2\cdots b_{n-1}$.

## Solution

(a) With $a=1/b_1$,
$$L_2^{2}=\begin{bmatrix} 0 & a \\ b_1 & 0 \end{bmatrix}^{2}=\begin{bmatrix} ab_1 & 0 \\ 0 & ab_1 \end{bmatrix}=I_2.$$
Similarly $L_n^{n}=I_n$ when $a b_1b_2\cdots b_{n-1}=1$: each application of $L_n$ shifts the entries down one class and multiplies the top entry by $a$, so after $n$ steps every entry returns to its place, multiplied by the product $a b_1b_2\cdots b_{n-1}$.

(b) The conjecture is
$$a=\frac{1}{b_1b_2\cdots b_{n-1}},$$
equivalently $a b_1b_2\cdots b_{n-1}=1$.

(c) By Exercise 2, for this Leslie matrix
$$p_n(\lambda)=\lambda^{n}-a b_1b_2\cdots b_{n-1}.$$
When $a b_1b_2\cdots b_{n-1}=1$, $p_n(\lambda)=\lambda^{n}-1$, whose roots are the $n$th roots of unity, all of absolute value $1$. Conversely, if $|\lambda|=1$ for all eigenvalues then the product of the eigenvalues is a unit-modulus number, so $|a b_1\cdots b_{n-1}|=1$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q64.py` builds $L_n$ with $a=1/(b_1\cdots b_{n-1})$ for $n=2,\ldots,8$ and checks $L_n^{n}=I_n$ and $p_n(\lambda)=\lambda^{n}-1$.
