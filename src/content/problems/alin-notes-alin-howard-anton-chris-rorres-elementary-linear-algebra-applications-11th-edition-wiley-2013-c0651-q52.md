---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files: []
---

## Problem

Derive the matrix $M$ in Equation (10) from Table 2.

## Hint

Each column of the transition matrix is the offspring distribution of one parent pair: multiply the probability of each male genotype by the probability of each female genotype.

## Solution

The six parent types (father, mother) are $(A,AA)$, $(A,Aa)$, $(A,aa)$, $(a,AA)$, $(a,Aa)$, $(a,aa)$, and the six offspring types are the same list. For each parent column of Table 2, the male offspring probabilities and the female offspring probabilities are independent, so the probability of a given next pair is their product. For example, for parents $(A,Aa)$ the male is $A$ or $a$ with probability $1/2$ each, and the female is $AA$ or $Aa$ with probability $1/2$ each, so the entries of the second column are $1/4$ in rows $(A,AA)$, $(A,Aa)$, $(a,AA)$, $(a,Aa)$ and $0$ elsewhere.

Doing this for all six columns gives
$$M=\begin{bmatrix} 1 & 1/4 & 0 & 0 & 0 & 0 \\ 0 & 1/4 & 0 & 1 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1/4 & 0 \\ 0 & 1/4 & 0 & 0 & 0 & 0 \\ 0 & 1/4 & 1 & 0 & 1/4 & 0 \\ 0 & 0 & 0 & 0 & 1/4 & 1 \end{bmatrix},$$
whose columns record the next-pair distribution for the parent types in the order above. Its eigenvalues are $1$, $1$ (again), $\frac{1}{2}$, $-\frac{1}{2}$, $\frac{1+\sqrt{5}}{4}$, and $\frac{1-\sqrt{5}}{4}$, as used later in the section.
