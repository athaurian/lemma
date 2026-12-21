---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 35
question_label: "1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 200)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Use Theorem 4.2.1 to determine which of the following are subspaces of $\mathbb{R}^3$.

(a) All vectors of the form $(a, 0, 0)$.

(b) All vectors of the form $(a, 1, 1)$.

(c) All vectors of the form $(a, b, c)$, where $b = a + c$.

(d) All vectors of the form $(a, b, c)$, where $b = a + c + 1$.

(e) All vectors of the form $(a, b, 0)$.

## Hint

Theorem 4.2.1 asks for closure under addition and scalar multiplication. Check the zero vector as well, since a set without it cannot be a subspace.

## Solution

(a) Subspace. $(a, 0, 0) + (a', 0, 0) = (a + a', 0, 0)$ and $k(a, 0, 0) = (ka, 0, 0)$.

(b) Not a subspace. $(0, 1, 1) + (0, 1, 1) = (0, 2, 2)$, which is not of the form $(a, 1, 1)$.

(c) Subspace. If $b = a + c$ and $b' = a' + c'$, then $(b + b') = (a + a') + (c + c')$, and for a scalar $k$, $(kb) = (ka) + (kc)$. The zero vector satisfies $0 = 0 + 0$.

(d) Not a subspace. The zero vector does not belong, since $0 \neq 0 + 0 + 1$.

(e) Subspace. $(a, b, 0) + (a', b', 0) = (a + a', b + b', 0)$ and $k(a, b, 0) = (ka, kb, 0)$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 1. (a), (c), (e)
