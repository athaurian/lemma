---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

18. (a) For what value or values of $k$, if any, is $M_{mn}$ isomorphic to $\mathbb{R}^k$?

(b) For what value or values of $k$, if any, is $M_{mn}$ isomorphic to $P_k$?

## Hint

Isomorphic finite-dimensional spaces have the same dimension. Recall $\dim(M_{mn}) = mn$ and $\dim(P_k) = k + 1$.

## Solution

(a) $\dim(M_{mn}) = mn$, so $M_{mn}$ is isomorphic to $\mathbb{R}^k$ exactly when $k = mn$. (Every finite-dimensional vector space over $\mathbb{R}$ of dimension $k$ is isomorphic to $\mathbb{R}^k$ by choosing a basis.)

(b) $\dim(P_k) = k + 1$, so $M_{mn}$ is isomorphic to $P_k$ exactly when $k + 1 = mn$, that is $k = mn - 1$. For example, $M_{22} \cong P_3$.
