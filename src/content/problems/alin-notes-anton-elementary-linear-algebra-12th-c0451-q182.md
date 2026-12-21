---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 182
question_label: "8.3 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "true"
  - "false"
  - "true"
  - "true"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 491 / book p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. The vector spaces $\mathbb{R}^{2}$ and $P_2$ are isomorphic.

b. If the kernel of a linear transformation $T : P_3 \to P_3$ is $\{\mathbf{0}\}$, then $T$ is an isomorphism.

c. Every linear transformation from $M_{33}$ to $P_9$ is an isomorphism.

d. There is a subspace of $M_{23}$ that is isomorphic to $\mathbb{R}^{4}$.

e. Isomorphic finite-dimensional vector spaces must have the same number of basis vectors.

f. $\mathbb{R}^{n}$ is isomorphic to a subspace of $\mathbb{R}^{n+1}$.

## Hint

Use that finite-dimensional spaces are isomorphic exactly when their dimensions agree, and that a linear operator on a finite-dimensional space is one-to-one exactly when it is onto.

## Solution

**a. False.** $\dim \mathbb{R}^{2} = 2$ but $\dim P_2 = 3$, so they are not isomorphic.

**b. True.** $T$ is a linear operator on the finite-dimensional space $P_3$. A trivial kernel makes it one-to-one, hence onto, hence an isomorphism.

**c. False.** $\dim M_{33} = 9$ but $\dim P_9 = 10$, so no linear map between them can be an isomorphism (and many such maps are not even one-to-one).

**d. True.** $M_{23}$ has dimension $6$, and any $4$-dimensional subspace of it (for example $\operatorname{span}\{E_{11}, E_{12}, E_{13}, E_{21}\}$) is isomorphic to $\mathbb{R}^{4}$ by Theorem 8.3.1.

**e. True.** The number of basis vectors is the dimension, which is an isomorphism invariant.

**f. True.** $\mathbb{R}^{n}$ is isomorphic to the subspace $\{(x_1, \ldots, x_n, 0)\}$ of $\mathbb{R}^{n+1}$, both having dimension $n$.
