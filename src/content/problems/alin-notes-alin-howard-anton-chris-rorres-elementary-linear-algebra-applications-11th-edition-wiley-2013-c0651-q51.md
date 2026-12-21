---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

In X-linked inheritance suppose that none of the females of genotype $Aa$ survive to maturity. Under inbreeding the possible sibling pairs are then
$$(A,AA),\ (A,aa),\ (a,AA),\ \text{and}\ (a,aa).$$
Find the transition matrix that describes how the genotype distribution changes in one generation.

## Hint

Use Table 2. A male offspring gets his single gene from the mother, a female gets one gene from each parent. Drop any offspring whose female is $Aa$, so the state vector has four entries.

## Solution

Order the four states as $(A,AA)$, $(A,aa)$, $(a,AA)$, $(a,aa)$ and let $\mathbf{x}_n=(a_n,c_n,d_n,f_n)^{T}$.

- From $(A,AA)$: the male is $A$ and the female is $AA$, so the next pair is $(A,AA)$ with probability $1$.
- From $(A,aa)$: the male gets $a$ from the mother, and the female is $Aa$, which does not survive. So this state contributes nothing.
- From $(a,AA)$: the male gets $A$ from the mother, and the female is $Aa$, which does not survive. So this state contributes nothing.
- From $(a,aa)$: the male is $a$ and the female is $aa$, so the next pair is $(a,aa)$ with probability $1$.

Hence the transition matrix is
$$M=\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
Its columns need not sum to $1$: starting from $(A,aa)$ or $(a,AA)$ the line has no surviving female offspring, so probability mass is lost. The only persistent types are $(A,AA)$ and $(a,aa)$.

## Rubric Notes

Official answer key:
$$M=\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
