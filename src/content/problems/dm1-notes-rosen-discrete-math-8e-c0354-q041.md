---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q041"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 41
question_label: "41"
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
$$(A_1 \cup A_2 \cup \cdots \cup A_n) \cap B = (A_1 \cap B) \cup (A_2 \cap B) \cup \cdots \cup (A_n \cap B).$$

## Hint

Dual of Exercise 40: in the inductive step apply $(X \cup Y) \cap B = (X \cap B) \cup (Y \cap B)$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** Both sides are $A_1 \cap B$.

**Inductive step.** Assume $P(k)$: $(\bigcup_{j=1}^{k} A_j) \cap B = \bigcup_{j=1}^{k} (A_j \cap B)$. Then
$$\left(\bigcup_{j=1}^{k+1} A_j\right) \cap B = \left(\left(\bigcup_{j=1}^{k} A_j\right) \cup A_{k+1}\right) \cap B = \left(\left(\bigcup_{j=1}^{k} A_j\right) \cap B\right) \cup (A_{k+1} \cap B),$$
by the distributive law of intersection over union. By the inductive hypothesis this equals
$$\left(\bigcup_{j=1}^{k} (A_j \cap B)\right) \cup (A_{k+1} \cap B) = \bigcup_{j=1}^{k+1} (A_j \cap B),$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, the identity holds for every positive integer $n$.
