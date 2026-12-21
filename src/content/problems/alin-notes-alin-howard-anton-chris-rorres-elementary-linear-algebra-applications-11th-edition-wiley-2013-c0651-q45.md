---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 2
question_label: "2"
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

In Example 1 suppose that the plants are always fertilized with a plant of genotype $Aa$ rather than one of genotype $AA$. Derive formulas for the fractions of the plants of genotypes $AA$, $Aa$, and $aa$ in the $n$th generation. Also, find the limiting genotype distribution as $n$ tends to infinity.

## Hint

Read the transition probabilities from Table 1 with the father fixed at $Aa$. The matrix has eigenvalues $1$, $1/2$, and $0$.

## Solution

When the father is $Aa$, Table 1 gives the offspring probabilities for a mother of genotype $AA$, $Aa$, $aa$ as $(1/2,1/2,0)$, $(1/4,1/2,1/4)$, $(0,1/2,1/2)$. So with $\mathbf{x}_n=(a_n,b_n,c_n)^{T}$,
$$\mathbf{x}_n=\begin{bmatrix} 1/2 & 1/4 & 0 \\ 1/2 & 1/2 & 1/2 \\ 0 & 1/4 & 1/2 \end{bmatrix}\mathbf{x}_{n-1}.$$
The eigenvalues of this matrix are $1$, $1/2$, $0$. Iterating (or diagonalizing) and using $a_0+b_0+c_0=1$ gives, for $n=1,2,\ldots$,
$$a_n=\frac{1}{4}+\left(\frac{1}{2}\right)^{n+1}(a_0-c_0), \qquad b_n=\frac{1}{2}, \qquad c_n=\frac{1}{4}-\left(\frac{1}{2}\right)^{n+1}(a_0-c_0).$$
As $n\to\infty$,
$$a_n\to\frac{1}{4}, \qquad b_n\to\frac{1}{2}, \qquad c_n\to\frac{1}{4}.$$

## Rubric Notes

Official answer key: $a_n=\frac{1}{4}+\left(\frac{1}{2}\right)^{n+1}(a_0-c_0)$, $b_n=\frac{1}{2}$, $c_n=\frac{1}{4}-\left(\frac{1}{2}\right)^{n+1}(a_0-c_0)$, $n=1,2,\ldots$, and $a_n\to\frac{1}{4}$, $b_n\to\frac{1}{2}$, $c_n\to\frac{1}{4}$ as $n\to\infty$.
