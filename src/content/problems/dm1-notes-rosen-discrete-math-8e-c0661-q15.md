---
id: dm1-notes-rosen-discrete-math-8e-c0661-q15
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 15
question_label: Exercise 15
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q177
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q177
---

## Problem

Let $R$ be the relation on the set of ordered pairs of positive integers such that $((a, b), (c, d)) \in R$ if and only if $a + d = b + c$. Show that $R$ is an equivalence relation.

## Hint

The condition $a + d = b + c$ is equivalent to $a - b = c - d$. So $R$ compares the difference of the two coordinates.

## Solution

Write $(a, b)\,R\,(c, d)$ when $a + d = b + c$, which is equivalent to $a - b = c - d$.

- **Reflexive:** $(a, b)\,R\,(a, b)$ because $a - b = a - b$.
- **Symmetric:** if $a - b = c - d$, then $c - d = a - b$, so $(c, d)\,R\,(a, b)$.
- **Transitive:** if $(a, b)\,R\,(c, d)$ and $(c, d)\,R\,(e, f)$, then $a - b = c - d$ and $c - d = e - f$. Combining these equalities gives $a - b = e - f$, which means $a + f = b + e$, that is, $(a, b)\,R\,(e, f)$.

Therefore $R$ is an equivalence relation. Its classes are indexed by the integer $a - b$, with class $\{(a, b) \mid a - b = k\}$ for each $k \in \mathbb{Z}$.
