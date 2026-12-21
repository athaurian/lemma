---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 100
question_label: "28"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that in $P_2$ every set with more than three vectors is linearly dependent.

## Hint

Use that $\dim P_2 = 3$ and Theorem 4.3.3, or a polynomial-degree argument.

## Solution

The space $P_2$ has dimension $3$, with basis $1, x, x^2$. By Theorem 4.3.3 (a set of more than $n$ vectors in $\mathbb{R}^n$ is dependent, applied through coordinates relative to a basis), any set of more than $3$ vectors in a 3-dimensional vector space is linearly dependent.

Concretely, if $p_1, \ldots, p_m$ are polynomials in $P_2$ with $m > 3$, write each as a coordinate vector $(a_0, a_1, a_2)$ in $\mathbb{R}^3$. Any $m > 3$ vectors in $\mathbb{R}^3$ are linearly dependent, and a dependence among the coordinate vectors is exactly a dependence among the polynomials.
