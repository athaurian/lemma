---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q042"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 42
question_label: "42"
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

Prove that if $A_1, A_2, \ldots, A_n$ and $B$ are sets, then
$$(A_1 - B) \cap (A_2 - B) \cap \cdots \cap (A_n - B) = (A_1 \cap A_2 \cap \cdots \cap A_n) - B.$$

## Hint

Use $A - B = A \cap \overline{B}$ and Exercise 39-style associativity in the inductive step.

## Solution

Let $P(n)$ be the identity for a positive integer $n$. Use the fact that $A - B = A \cap \overline{B}$, where $\overline{B}$ is the complement of $B$.

**Basis step ($n = 1$).** Both sides are $A_1 - B$.

**Inductive step.** Assume $P(k)$. Then
$$\bigcap_{j=1}^{k+1} (A_j - B) = \left(\bigcap_{j=1}^{k} (A_j - B)\right) \cap (A_{k+1} - B) = \left(\left(\bigcap_{j=1}^{k} A_j\right) - B\right) \cap (A_{k+1} \cap \overline{B}).$$
Writing $(X - B) = X \cap \overline{B}$ this is $\left(\bigcap_{j=1}^{k} A_j\right) \cap \overline{B} \cap A_{k+1} \cap \overline{B} = \left(\bigcap_{j=1}^{k+1} A_j\right) \cap \overline{B}$, which is $\left(\bigcap_{j=1}^{k+1} A_j\right) - B$. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, the identity holds for every positive integer $n$.
