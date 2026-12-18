---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q043"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A_1, A_2, \ldots, A_n$ are subsets of a universal set $U$, then
$$\overline{\bigcup_{k=1}^{n} A_k} = \bigcap_{k=1}^{n} \overline{A_k}.$$

## Hint

Generalized De Morgan's law. Basis $n = 1$. In the inductive step use $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$.

## Solution

Let $P(n)$ be the identity $\overline{\bigcup_{k=1}^{n} A_k} = \bigcap_{k=1}^{n} \overline{A_k}$ for subsets of a universal set $U$.

**Basis step ($n = 1$).** Both sides are $\overline{A_1}$.

**Inductive step.** Assume $P(k)$ and use De Morgan's law in the form $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$:
$$\overline{\bigcup_{j=1}^{k+1} A_j} = \overline{\left(\bigcup_{j=1}^{k} A_j\right) \cup A_{k+1}} = \overline{\bigcup_{j=1}^{k} A_j} \cap \overline{A_{k+1}} = \left(\bigcap_{j=1}^{k} \overline{A_j}\right) \cap \overline{A_{k+1}} = \bigcap_{j=1}^{k+1} \overline{A_j},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $P(n)$ holds for every positive integer $n$.
