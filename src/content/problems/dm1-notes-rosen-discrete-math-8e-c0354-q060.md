---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q060"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 60
question_label: "60"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use mathematical induction to show that $\neg(p_1 \lor p_2 \lor \cdots \lor p_n)$ is equivalent to $\neg p_1 \land \neg p_2 \land \cdots \land \neg p_n$ whenever $p_1, p_2, \ldots, p_n$ are propositions.

## Hint

Generalized De Morgan's law, proved by induction using $\neg(X \lor Y) \equiv \neg X \land \neg Y$.

## Solution

Let $P(n)$ be the equivalence for a positive integer $n$.

**Basis step ($n = 1$).** $\neg p_1 \equiv \neg p_1$.

**Inductive step.** Assume $\neg(p_1 \lor \cdots \lor p_k) \equiv \neg p_1 \land \cdots \land \neg p_k$. Then
$$\neg(p_1 \lor \cdots \lor p_k \lor p_{k+1}) \equiv \neg\bigl((p_1 \lor \cdots \lor p_k) \lor p_{k+1}\bigr) \equiv \neg(p_1 \lor \cdots \lor p_k) \land \neg p_{k+1},$$
by De Morgan's law, and by the inductive hypothesis this is equivalent to $\neg p_1 \land \cdots \land \neg p_k \land \neg p_{k+1}$. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, the two propositions are equivalent for every positive integer $n$.
