---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q043"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Prove or disprove that if $A$ and $B$ are sets, then $\mathcal{P}(A \times B) = \mathcal{P}(A) \times \mathcal{P}(B)$.

## Hint

Try the smallest nontrivial sets. Even the shapes of the elements differ: a subset of $A \times B$ versus a pair of subsets.

## Solution

The statement is false. Take $A = \{a\}$ and $B = \{b\}$: then $A \times B = \{(a, b)\}$ and
$\mathcal{P}(A \times B) = \{\emptyset, \{(a, b)\}\}$, which has 2 elements. On the other hand
$\mathcal{P}(A) \times \mathcal{P}(B) = \{\emptyset, \{a\}\} \times \{\emptyset, \{b\}\} = {}$ ${(\emptyset, \emptyset), (\emptyset, \{b\}), (\{a\}, \emptyset), (\{a\}, \{b\})}$, which has 4 elements. Since $|A \times B| = mn$ gives $|\mathcal{P}(A \times B)| = 2^{mn}$ while $|\mathcal{P}(A) \times \mathcal{P}(B)| = 2^{m} 2^{n} = 2^{m+n}$, the sets also differ in cardinality except in degenerate cases, and the elements have different types anyway (subsets of pairs versus pairs of subsets).
