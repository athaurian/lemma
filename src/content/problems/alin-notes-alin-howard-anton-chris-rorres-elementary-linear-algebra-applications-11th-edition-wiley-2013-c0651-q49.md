---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

In the section on X-linked inheritance, suppose that the initial parents are equally likely to be of any of the six possible genotype parents; that is,
$$\mathbf{x}^{(0)}=\begin{bmatrix} 1/6 \\ 1/6 \\ 1/6 \\ 1/6 \\ 1/6 \\ 1/6 \end{bmatrix}.$$
Using Equation (12), calculate $\mathbf{x}^{(n)}$ and also calculate the limit of $\mathbf{x}^{(n)}$ as $n$ tends to infinity.

## Hint

The eigenvalues are $1$ (twice), $1/2$, $-1/2$, and $\frac{1\pm\sqrt{5}}{4}$, with eigenvectors the columns of the given $P$. The initial vector is symmetric, so several entries coincide.

## Solution

With $\mathbf{x}^{(n)}=PD^{n}P^{-1}\mathbf{x}^{(0)}$ and $\mathbf{x}^{(0)}=\frac{1}{6}(1,\ldots,1)^{T}$, the coordinates turn out to be (writing $\lambda=\frac{1+\sqrt{5}}{4}$ and $\bar\lambda=\frac{1-\sqrt{5}}{4}$)

$$x_1^{(n)}=x_6^{(n)}=\frac{1}{2}+\frac{\sqrt{5}-2}{12}\bar\lambda^{n}-\frac{\sqrt{5}+2}{12}\lambda^{n},$$
$$x_2^{(n)}=x_5^{(n)}=\frac{(1+\sqrt{5})^{n+1}+(1-\sqrt{5})^{n+1}}{12\cdot 4^{n}},$$
$$x_3^{(n)}=x_4^{(n)}=\frac{(1+\sqrt{5})^{n}+(1-\sqrt{5})^{n}}{12\cdot 4^{n}}.$$

For example, at $n=0$ each expression equals $1/6$, and at $n=1$ they give $5/24$ for $x_1$, $1/4$ for $x_2$, and $1/24$ for $x_3$, which agree with multiplying $\mathbf{x}^{(0)}$ by $M$.

Because $|\lambda|,|\bar\lambda|<1$ and $|1\pm\sqrt{5}|<4$, all the powers decay, so
$$\lim_{n\to\infty}\mathbf{x}^{(n)}=\begin{bmatrix} 1/2 \\ 0 \\ 0 \\ 0 \\ 0 \\ 1/2 \end{bmatrix}.$$
This agrees with Equation (13), since with every $a_0,\ldots,f_0$ equal to $1/6$ the limiting probabilities are $1/6+\frac{2}{6}+\frac{1}{6}+\frac{2}{6}+\frac{1}{6}=\frac{1}{2}$ for both $(A,AA)$ and $(a,aa)$.

## Rubric Notes

Official answer key: $\mathbf{x}^{(n)}$ has entries
$x_1=x_6=\frac{1}{2}+\frac{1}{3\cdot 4^{n+2}}\left[(a-\sqrt{5})(1-\sqrt{5})^{n+1}+(a+\sqrt{5})(1+\sqrt{5})^{n+1}\right]$ (the printed coefficients are rational surds of $\sqrt{5}$),
$x_2=x_5=\frac{1}{3\cdot 4^{n+1}}\left[(1+\sqrt{5})^{n+1}+(1-\sqrt{5})^{n+1}\right]$,
$x_3=x_4=\frac{1}{3\cdot 4^{n+1}}\left[(1+\sqrt{5})^{n}+(1-\sqrt{5})^{n}\right]$,
and $\mathbf{x}^{(n)}\to\begin{bmatrix} 1/2 \\ 0 \\ 0 \\ 0 \\ 0 \\ 1/2 \end{bmatrix}$ as $n\to\infty$.
