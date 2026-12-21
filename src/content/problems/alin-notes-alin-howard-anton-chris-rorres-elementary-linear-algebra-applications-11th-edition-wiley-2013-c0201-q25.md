---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the given set with the stated operations is a vector space.

25. The set $V = \{\mathbf{0}\}$ with the operations of addition and scalar multiplication given in Example 1.

## Hint

There is only one vector, and every operation returns it. Check the ten axioms one at a time.

## Solution

In Example 1, $V$ consists of the single object $\mathbf{0}$, with $\mathbf{0} + \mathbf{0} = \mathbf{0}$ and $k\mathbf{0} = \mathbf{0}$ for every scalar $k$.

- Axioms 1 and 6: the only possible results, $\mathbf{0} + \mathbf{0}$ and $k\mathbf{0}$, both lie in $V$.
- Axioms 2 and 3: all sums of the only vector are $\mathbf{0}$, so commutativity and associativity hold.
- Axiom 4: $\mathbf{0} + \mathbf{0} = \mathbf{0}$, so $\mathbf{0}$ is the zero vector.
- Axiom 5: the negative of $\mathbf{0}$ is $\mathbf{0}$, since $\mathbf{0} + \mathbf{0} = \mathbf{0}$.
- Axioms 7-9: both sides of each equation are $\mathbf{0}$.
- Axiom 10: $1\mathbf{0} = \mathbf{0}$.

All ten axioms hold, so $V$ is a vector space.
