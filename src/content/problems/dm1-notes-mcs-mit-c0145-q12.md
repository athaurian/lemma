---
id: "dm1-notes-mcs-mit-c0145-q12"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 12
question_label: "5.12"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q12.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 4.1.2
    source: md_01/refs/mcs_mit.pdf
    page: 168

---

## Problem

**Problem 5.12.** Prove the Distributive Law of intersection over the union of $n$ sets by induction:

$$A \cap \bigcup_{i=1}^{n} B_i = \bigcup_{i=1}^{n} (A \cap B_i). \qquad (5.14)$$

Hint: Theorem 4.1.2 gives the $n = 2$ case.

## Hint

Split the union into the first $n$ sets plus $B_{n+1}$, apply the $n = 2$ case, then apply the induction hypothesis.

## Solution

Proof by induction on $n \ge 1$. The induction hypothesis $P(n)$ is equation (5.14).

**Base case** ($n = 1$). Both sides are $A \cap B_1$.

**Inductive step.** Assume $P(n)$. Then

$$A \cap \bigcup_{i=1}^{n+1} B_i = A \cap \left( \bigcup_{i=1}^{n} B_i \cup B_{n+1} \right) = \left( A \cap \bigcup_{i=1}^{n} B_i \right) \cup (A \cap B_{n+1})$$

by the $n = 2$ case of distributivity. By $P(n)$ this equals

$$\bigcup_{i=1}^{n} (A \cap B_i) \cup (A \cap B_{n+1}) = \bigcup_{i=1}^{n+1} (A \cap B_i).$$

So $P(n+1)$ holds. By induction $P(n)$ holds for all $n \ge 1$. $\square$
