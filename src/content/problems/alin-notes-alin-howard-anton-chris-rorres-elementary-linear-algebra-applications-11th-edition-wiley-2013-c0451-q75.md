---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

9. $T : \mathbb{R}^{\infty} \to \mathbb{R}^{\infty}$, where
$$T(a_0, a_1, a_2, \ldots, a_n, \ldots) = (0, a_0, a_1, a_2, \ldots, a_n, \ldots)$$

## Hint

The map shifts every sequence one place to the right and inserts a zero. Check which sequences become the zero sequence.

## Solution

$T$ is linear, since
$$T(\mathbf{a} + \mathbf{b}) = (0, a_0 + b_0, a_1 + b_1, \ldots) = T(\mathbf{a}) + T(\mathbf{b})$$
and $T(c\mathbf{a}) = cT(\mathbf{a})$ for every scalar $c$.

The kernel is $\{0\}$: the output of $T$ has entries $a_0, a_1, \ldots$ in positions $1, 2, \ldots$, so $T(\mathbf{a}) = \mathbf{0}$ forces $a_i = 0$ for every $i$.

The range is the set of sequences whose first entry is $0$, which is a proper subspace of $\mathbb{R}^{\infty}$: for example $(1, 0, 0, \ldots)$ is not in $R(T)$. So $T$ is one-to-one but not onto.
