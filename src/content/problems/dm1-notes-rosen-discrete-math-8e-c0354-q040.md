---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 40
question_label: "40"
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
$$(A_1 \cap A_2 \cap \cdots \cap A_n) \cup B = (A_1 \cup B) \cap (A_2 \cup B) \cap \cdots \cap (A_n \cup B).$$

## Hint

Basis $n = 1$. In the inductive step apply the distributive law $(X \cap Y) \cup B = (X \cup B) \cap (Y \cup B)$ with $X = \bigcap_{j=1}^{k} A_j$ and $Y = A_{k+1}$.

## Solution

Let $P(n)$ be the identity for a positive integer $n$.

**Basis step ($n = 1$).** Both sides are $A_1 \cup B$.

**Inductive step.** Assume $P(k)$: $(\bigcap_{j=1}^{k} A_j) \cup B = \bigcap_{j=1}^{k} (A_j \cup B)$. Then
$$\left(\bigcap_{j=1}^{k+1} A_j\right) \cup B = \left(\left(\bigcap_{j=1}^{k} A_j\right) \cap A_{k+1}\right) \cup B = \left(\left(\bigcap_{j=1}^{k} A_j\right) \cup B\right) \cap (A_{k+1} \cup B),$$
by the distributive law of union over intersection. By the inductive hypothesis this equals
$$\left(\bigcap_{j=1}^{k} (A_j \cup B)\right) \cap (A_{k+1} \cup B) = \bigcap_{j=1}^{k+1} (A_j \cup B),$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, the identity holds for every positive integer $n$.
