---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 52
question_label: "4.8 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 271 / book p. 257)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be a $5 \times 7$ matrix with rank 4.

(a) What is the dimension of the solution space of $A\mathbf{x} = \mathbf{0}$?

(b) Is $A\mathbf{x} = \mathbf{b}$ consistent for all vectors $\mathbf{b}$ in $\mathbb{R}^5$? Explain.

## Hint

The solution space of $A\mathbf{x} = \mathbf{0}$ is the null space. For (b) compare the column space with $\mathbb{R}^5$.

## Solution

**(a)** The solution space of $A\mathbf{x} = \mathbf{0}$ is the null space of $A$, of dimension

$$7 - \operatorname{rank}(A) = 7 - 4 = 3.$$

**(b)** No. The column space of $A$ has dimension 4, so it is a proper subspace of $\mathbb{R}^5$. Choosing $\mathbf{b}$ outside it makes $A\mathbf{x} = \mathbf{b}$ inconsistent.
