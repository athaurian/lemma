---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 782, Answers to Exercises)"
---

## Problem

Calculate the net reproduction rate of the animal population in Example 1.

## Hint

For $L=\begin{bmatrix} 0 & 4 & 3 \\ 1/2 & 0 & 0 \\ 0 & 1/4 & 0 \end{bmatrix}$ use $R=a_1+a_2b_1+a_3b_1b_2$.

## Solution

In Example 1 the Leslie matrix is
$$L=\begin{bmatrix} 0 & 4 & 3 \\ 1/2 & 0 & 0 \\ 0 & 1/4 & 0 \end{bmatrix},$$
The first row is $(a_1,a_2,a_3)=(0,4,3)$ and the survival fractions are $b_1=1/2$ and $b_2=1/4$. Hence
$$R=a_1+a_2b_1+a_3b_1b_2=0+4\cdot\frac{1}{2}+3\cdot\frac{1}{2}\cdot\frac{1}{4}=2+\frac{3}{8}=\frac{19}{8}=2.375.$$
Since $R>1$, the population is eventually increasing, consistent with $\lambda_1=3/2>1$.

## Rubric Notes

Official answer key: 2.375
