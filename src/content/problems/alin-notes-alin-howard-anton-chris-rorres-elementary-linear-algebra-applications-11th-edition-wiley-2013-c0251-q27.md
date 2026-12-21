---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 27
question_label: "4.7 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the row vectors of an $n \times n$ invertible matrix $A$ form a basis for $\mathbb{R}^n$.

## Hint

An invertible $n \times n$ matrix has rank $n$. How many independent rows is that, and how big is the row space?

## Solution

Since $A$ is invertible, its reduced row echelon form is $I_n$, so $\operatorname{rank}(A) = n$. The row space of $A$ is a subspace of $\mathbb{R}^n$ of dimension $n$, hence it is all of $\mathbb{R}^n$.

The $n$ row vectors of $A$ span $\mathbb{R}^n$ and there are exactly $n$ of them, so they are linearly independent (any dependence would lower the span's dimension below $n$). A linearly independent spanning set is a basis, so the rows of $A$ form a basis of $\mathbb{R}^n$. $\blacksquare$
