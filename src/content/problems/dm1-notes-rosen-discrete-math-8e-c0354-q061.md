---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q061"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 61
question_label: "61*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 3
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

Show that
$$[(p_1 \to p_2) \land (p_2 \to p_3) \land \cdots \land (p_{n-1} \to p_n)] \to [(p_1 \land p_2 \land \cdots \land p_{n-1}) \to p_n]$$
is a tautology whenever $p_1, p_2, \ldots, p_n$ are propositions, where $n \ge 2$.

## Hint

Induct on $n$. In the inductive step assume the chain through $p_n$ and the premises $p_1 \land \cdots \land p_n$, derive $p_n$ from the inductive hypothesis, then use $p_n \to p_{n+1}$.

## Solution

Let $P(n)$ be the statement that the displayed formula is a tautology for $n \ge 2$.

**Basis step ($n = 2$).** $[(p_1 \to p_2)] \to [(p_1) \to p_2]$ is a tautology, since the consequent is the antecedent.

**Inductive step.** Assume $P(k)$: the chain of $k-1$ implications implies $(p_1 \land \cdots \land p_{k-1}) \to p_k$. To show $P(k+1)$, suppose the chain $(p_1 \to p_2) \land \cdots \land (p_k \to p_{k+1})$ is true and also $p_1 \land \cdots \land p_k$ is true. In particular the first $k-1$ implications are true and $p_1 \land \cdots \land p_{k-1}$ is true, so by the inductive hypothesis $p_k$ is true. Together with $p_k \to p_{k+1}$ this gives $p_{k+1}$. Hence the chain implies $(p_1 \land \cdots \land p_k) \to p_{k+1}$, which is $P(k+1)$.

**Conclusion.** By mathematical induction, the formula is a tautology for every $n \ge 2$.
