---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 27
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 486 / book p. 472)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(a) The vector spaces $\mathbb{R}^2$ and $P_2$ are isomorphic.

(b) If the kernel of a linear transformation $T : P_3 \to P_3$ is $\{0\}$, then $T$ is an isomorphism.

(c) Every linear transformation from $M_{33}$ to $P_9$ is an isomorphism.

(d) There is a subspace of $M_{23}$ that is isomorphic to $\mathbb{R}^4$.

(e) Isomorphic finite-dimensional vector spaces must have the same number of basis vectors.

(f) $\mathbb{R}^n$ is isomorphic to a subspace of $\mathbb{R}^{n+1}$.

## Hint

Isomorphic finite-dimensional spaces have equal dimension. For an existential statement, build the object. For a universal statement, look for a counterexample such as the zero map.

## Solution

(a) False. $\dim(\mathbb{R}^2) = 2$ but $\dim(P_2) = 3$, and isomorphic finite-dimensional spaces must have equal dimension.

(b) True. $T$ is injective, and for a linear map from a finite-dimensional space to itself, injective is equivalent to surjective, hence to being an isomorphism.

(c) False. Both spaces have dimension $9$, but not every linear map between them is invertible. For example, the zero transformation is not an isomorphism.

(d) True. $\dim(M_{23}) = 6$, so $M_{23}$ contains a subspace of dimension $4$, for example the matrices whose last two entries in each row are zero. Any $4$-dimensional real vector space is isomorphic to $\mathbb{R}^4$.

(e) True. In a finite-dimensional space every basis has the same number of vectors, namely the dimension, and isomorphic spaces have equal dimension.

(f) True. The set $\{(x_1, \ldots, x_n, 0) : x_i \in \mathbb{R}\}$ is a subspace of $\mathbb{R}^{n+1}$ isomorphic to $\mathbb{R}^n$.
