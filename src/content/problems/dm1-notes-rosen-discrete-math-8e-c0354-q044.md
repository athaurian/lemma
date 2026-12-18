---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q044"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 44
question_label: "44"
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
$$(A_1 - B) \cup (A_2 - B) \cup \cdots \cup (A_n - B) = (A_1 \cup A_2 \cup \cdots \cup A_n) - B.$$

## Hint

Use $A - B = A \cap \overline{B}$ and the distributivity of union over intersection in the inductive step.

## Solution

Let $P(n)$ be the identity for a positive integer $n$, and use $A - B = A \cap \overline{B}$.

**Basis step ($n = 1$).** Both sides are $A_1 - B$.

**Inductive step.** Assume $P(k)$. Then
$$\bigcup_{j=1}^{k+1} (A_j - B) = \left(\left(\bigcup_{j=1}^{k} A_j\right) - B\right) \cup (A_{k+1} \cap \overline{B}) = \left(\bigcup_{j=1}^{k} A_j \cup A_{k+1}\right) \cap \overline{B},$$
where the second equality distributes $\overline{B}$ over the union: $(X \cap \overline{B}) \cup (Y \cap \overline{B}) = (X \cup Y) \cap \overline{B}$. The last expression is $\left(\bigcup_{j=1}^{k+1} A_j\right) - B$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, the identity holds for every positive integer $n$.
