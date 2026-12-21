---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

Use Equation (10) to show that if only the first age class of an animal population is harvested,
$$L\mathbf{x}_1 - \mathbf{x}_1 = \begin{bmatrix} R-1 \\ 0 \\ \vdots \\ 0 \end{bmatrix},$$
where $R$ is the net reproduction rate of the population.

## Hint

Equation (10) gives $\mathbf{x}_1 \propto (1, b_1, b_1b_2, \ldots, b_1b_2\cdots b_{n-1})$. Multiply by the Leslie matrix and compare entry by entry.

## Solution

Take
$$\mathbf{x}_1 = \begin{bmatrix} 1 \\ b_1 \\ b_1b_2 \\ \vdots \\ b_1b_2\cdots b_{n-1} \end{bmatrix},$$
which is the vector of Equation (10) for a harvest policy that leaves only the first class subject to a nontrivial harvest fraction.

The first entry of $L\mathbf{x}_1$ is
$$(L\mathbf{x}_1)_1 = a_1 + a_2b_1 + a_3b_1b_2 + \cdots + a_n b_1b_2\cdots b_{n-1} = R,$$
the net reproduction rate. For $i \ge 2$ the $i$th row of $L$ has only the entry $b_{i-1}$ in column $i-1$, so
$$(L\mathbf{x}_1)_i = b_{i-1}x_{1,i-1} = b_{i-1}\,b_1\cdots b_{i-2} = b_1\cdots b_{i-1} = x_{1,i}.$$
Therefore
$$L\mathbf{x}_1 - \mathbf{x}_1 = \begin{bmatrix} R \\ b_1 \\ b_1b_2 \\ \vdots \end{bmatrix} - \begin{bmatrix} 1 \\ b_1 \\ b_1b_2 \\ \vdots \end{bmatrix} = \begin{bmatrix} R-1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}.$$
