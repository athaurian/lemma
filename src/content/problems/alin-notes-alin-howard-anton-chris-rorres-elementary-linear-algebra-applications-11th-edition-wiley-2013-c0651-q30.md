---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 16
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 666 / book p. 652)"
rubric_files: []
---

## Problem

The eigenvalues and eigenvectors for the cat map matrix
$$C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$$
are
$$\lambda_1=\frac{3+\sqrt{5}}{2},\qquad \lambda_2=\frac{3-\sqrt{5}}{2},$$
$$\mathbf{v}_1=\begin{bmatrix} 1 \\ \frac{1+\sqrt{5}}{2} \end{bmatrix},\qquad \mathbf{v}_2=\begin{bmatrix} 1 \\ \frac{1-\sqrt{5}}{2} \end{bmatrix}.$$
Using these eigenvalues and eigenvectors, we can define
$$D=\begin{bmatrix} \frac{3+\sqrt{5}}{2} & 0 \\ 0 & \frac{3-\sqrt{5}}{2} \end{bmatrix} \qquad \text{and} \qquad P=\begin{bmatrix} 1 & 1 \\ \frac{1+\sqrt{5}}{2} & \frac{1-\sqrt{5}}{2} \end{bmatrix}$$
and write $C=PDP^{-1}$; hence $C^{n}=PD^{n}P^{-1}$. Use a computer to show that
$$C^{n}=\begin{bmatrix} c_{11}^{(n)} & c_{12}^{(n)} \\ c_{21}^{(n)} & c_{22}^{(n)} \end{bmatrix}$$
where
$$c_{11}^{(n)}=\left(\frac{1+\sqrt{5}}{2\sqrt{5}}\right)\left(\frac{3-\sqrt{5}}{2}\right)^{n}-\left(\frac{1-\sqrt{5}}{2\sqrt{5}}\right)\left(\frac{3+\sqrt{5}}{2}\right)^{n},$$
$$c_{22}^{(n)}=\left(\frac{1+\sqrt{5}}{2\sqrt{5}}\right)\left(\frac{3+\sqrt{5}}{2}\right)^{n}-\left(\frac{1-\sqrt{5}}{2\sqrt{5}}\right)\left(\frac{3-\sqrt{5}}{2}\right)^{n}$$
and
$$c_{12}^{(n)}=c_{21}^{(n)}=\frac{1}{\sqrt{5}}\left[\left(\frac{3+\sqrt{5}}{2}\right)^{n}-\left(\frac{3-\sqrt{5}}{2}\right)^{n}\right].$$
How can you use these results and your conclusions in Exercise T1 to simplify the method for computing $\Pi(p)$?

## Hint

$C^{n}=I$ exactly when $D^{n}=I$, since $P$ is invertible. Because $\lambda_1\lambda_2=1$, the condition reduces to a single eigenvalue.

## Solution

Since $P$ is invertible, $C^{n}=PD^{n}P^{-1}=I$ if and only if $D^{n}=I$, that is $\lambda_1^{n}=\lambda_2^{n}=1$. The eigenvalues satisfy $\lambda_1\lambda_2=1$, so $\lambda_2=\lambda_1^{-1}$ and $\lambda_1^{n}=1$ already implies $\lambda_2^{n}=1$. Therefore
$$\Pi(p)=\text{the smallest } n\ge 1 \text{ with } \lambda_1^{n}\equiv 1 \pmod p,$$
where $\lambda_1=\frac{3+\sqrt{5}}{2}$ is computed in $\mathbb{Z}_p$ when $5$ is a quadratic residue modulo $p$, and in the field extension $\mathbb{Z}_p[\sqrt{5}]$ otherwise.

In practice this means computing powers of a single number $\lambda_1$ (in modular arithmetic with $\sqrt{5}$ represented formally) instead of multiplying $2\times 2$ matrices. Since $\lambda_1$ has norm $1$, its order divides $p-1$ when $5$ is a square modulo $p$, and divides $p+1$ otherwise, which also bounds the search for $\Pi(p)$.

For example, modulo $101$: $5$ is not a quadratic residue, so $\lambda_1$ lies in the extension of size $101^{2}-1=(p-1)(p+1)=100\cdot 102$, and one checks that $\lambda_1^{25}\equiv 1$ but $\lambda_1^{5}\not\equiv 1$, giving $\Pi(101)=25$, as in Exercise 4.
