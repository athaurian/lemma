---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files: []
---

## Problem

From (13) show that under X-linked inheritance with inbreeding, the probability that the limiting sibling pairs will be of type $(A,AA)$ is the same as the proportion of $A$ genes in the initial population.

## Hint

A male carries one $X$ gene and a female two. Count the $A$ genes in each of the six pair types and compare with the first entry of (13).

## Solution

Equation (13) gives the limiting probability of type $(A,AA)$ as
$$a_0+\frac{2}{3}b_0+\frac{1}{3}c_0+\frac{2}{3}d_0+\frac{1}{3}e_0.$$
In X-linked inheritance a male carries one gene and a female two, so a sibling pair carries three genes in total. The number of $A$ genes is $3$ in $(A,AA)$, $2$ in $(A,Aa)$ and $(a,AA)$, $1$ in $(A,aa)$ and $(a,Aa)$, and $0$ in $(a,aa)$. Hence the proportion of $A$ genes in the initial population is
$$\frac{3a_0+2b_0+1c_0+2d_0+1e_0+0f_0}{3}=a_0+\frac{2}{3}b_0+\frac{1}{3}c_0+\frac{2}{3}d_0+\frac{1}{3}e_0,$$
using $a_0+b_0+c_0+d_0+e_0+f_0=1$. This equals the limiting probability of $(A,AA)$ from (13).
