---
id: dm1-notes-rosen-discrete-math-8e-c0661-q16
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 16
question_label: Exercise 16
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q178
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q178
---

## Problem

Let $R$ be the relation on the set of ordered pairs of positive integers such that $((a, b), (c, d)) \in R$ if and only if $ad = bc$. Show that $R$ is an equivalence relation.

## Hint

The condition $ad = bc$ says that the two ordered pairs have the same ratio $a/b = c/d$. Reflexivity and symmetry are direct, and transitivity needs a multiplication and cancellation.

## Solution

Write $(a, b)\,R\,(c, d)$ when $ad = bc$.

- **Reflexive:** $(a, b)\,R\,(a, b)$ because $ab = ba$.
- **Symmetric:** if $ad = bc$, then $cb = da$, so $(c, d)\,R\,(a, b)$.
- **Transitive:** suppose $(a, b)\,R\,(c, d)$ and $(c, d)\,R\,(e, f)$, that is, $ad = bc$ and $cf = de$. Multiplying the first equation by $f$ gives $adf = bcf$. Substituting $cf = de$ gives $adf = bde$. Since $d$ is a positive integer, $d \neq 0$, so cancelling $d$ gives $af = be$, which means $(a, b)\,R\,(e, f)$.

Therefore $R$ is an equivalence relation.
