---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 3
question_label: "3"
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

In Example 1 suppose that the initial plants are fertilized with genotype $AA$, the first generation is fertilized with genotype $Aa$, the second generation is fertilized with genotype $AA$, and this alternating pattern of fertilization is kept up. Find formulas for the fractions of the plants of genotypes $AA$, $Aa$, and $aa$ in the $n$th generation.

## Hint

Two consecutive generations compose to a matrix with eigenvalues $1$, $1/4$, and $0$. Treat odd and even generations separately.

## Solution

Let $M_{AA}$ and $M_{Aa}$ be the transition matrices for fertilization by $AA$ and by $Aa$ respectively,
$$M_{AA}=\begin{bmatrix} 1 & 1/2 & 0 \\ 0 & 1/2 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \qquad M_{Aa}=\begin{bmatrix} 1/2 & 1/4 & 0 \\ 1/2 & 1/2 & 1/2 \\ 0 & 1/4 & 1/2 \end{bmatrix}.$$
Then $\mathbf{x}_n$ is obtained from $\mathbf{x}_{n-1}$ by $M_{AA}$ for odd $n$ and by $M_{Aa}$ for even $n$. The two-step product $M_{Aa}M_{AA}$ has eigenvalues $1$, $1/4$, $0$. Iterating and using $a_0+b_0+c_0=1$ gives, with $\Delta=2a_0-b_0-4c_0$,
$$a_{2n+1}=\frac{2}{3}+\frac{\Delta}{6\cdot 4^{n}}, \qquad b_{2n+1}=\frac{1}{3}-\frac{\Delta}{6\cdot 4^{n}}, \qquad c_{2n+1}=0$$
for $n=0,1,2,\ldots$, and
$$a_{2n}=\frac{5}{12}+\frac{\Delta}{6\cdot 4^{n}}, \qquad b_{2n}=\frac{1}{2}, \qquad c_{2n}=\frac{1}{12}-\frac{\Delta}{6\cdot 4^{n}}$$
for $n=1,2,\ldots$.

## Rubric Notes

Official answer key, with $n=0,1,2,\ldots$ for the odd generations and $n=1,2,\ldots$ for the even ones:

$a_{2n+1}=\frac{2}{3}+\frac{1}{6\cdot 4^{n}}(2a_0-b_0-4c_0)$, $b_{2n+1}=\frac{1}{3}-\frac{1}{6\cdot 4^{n}}(2a_0-b_0-4c_0)$, $c_{2n+1}=0$.

$a_{2n}=\frac{5}{12}+\frac{1}{6\cdot 4^{n}}(2a_0-b_0-4c_0)$, $b_{2n}=\frac{1}{2}$, $c_{2n}=\frac{1}{12}-\frac{1}{6\cdot 4^{n}}(2a_0-b_0-4c_0)$.
