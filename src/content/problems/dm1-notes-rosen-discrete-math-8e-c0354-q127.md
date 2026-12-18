---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q127"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 42
question_label: "42*"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the principle of mathematical induction and strong induction are equivalent; that is, each can be shown to be valid from the other.

## Hint

From mathematical induction, apply it to $Q(n) = P(1) \land \cdots \land P(n)$ to prove strong induction. Strong induction implies ordinary induction because its hypothesis contains $P(k)$.

## Solution

Show each principle implies the other.

**Strong induction from mathematical induction.** Assume the principle of mathematical induction: if $Q(1)$ and $Q(k) \to Q(k+1)$ for all $k$, then $Q(n)$ for all $n$. Suppose $P(1)$ holds and $[P(1) \land \cdots \land P(k)] \to P(k+1)$ for all $k$. Let $Q(n) = P(1) \land \cdots \land P(n)$. Then $Q(1) = P(1)$ holds, and $Q(k) \to Q(k+1)$ because $Q(k+1) = Q(k) \land P(k+1)$ and $P(k+1)$ follows from the strong inductive step. By mathematical induction $Q(n)$ holds for all $n$, hence $P(n)$ does.

**Mathematical induction from strong induction.** Strong induction says: if $P(1)$ and $[P(1) \land \cdots \land P(k)] \to P(k+1)$ for all $k$, then $P(n)$ for all $n$. If merely $P(1)$ and $P(k) \to P(k+1)$ hold, then the stronger hypothesis $[P(1) \land \cdots \land P(k)] \to P(k+1)$ also holds (since $P(k)$ is one of the conjuncts), so strong induction gives $P(n)$ for all $n$.

Hence the two principles are equivalent.
