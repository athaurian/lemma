---
id: "dm1-notes-mcs-mit-c0145-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 30
question_label: "5.30"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q30.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 178-179)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 5.2.2
    source: md_01/refs/mcs_mit.pdf

---

## Problem

**Problem 5.30.** The Fibonacci numbers $F(n)$ are described in Section 5.2.2.

These numbers satisfy many unexpected identities, such as

$$F(0)^2 + F(1)^2 + \cdots + F(n)^2 = F(n)F(n+1). \qquad (5.21)$$

Equation (5.21) can be proved to hold for all $n \in \mathbb{N}$ by induction, using the equation itself as the induction hypothesis $P(n)$.

(a) Prove the base case ($n = 0$).

(b) Now prove the inductive step.

## Hint

For (b), add $F(n+1)^2$ to both sides and use $F(n+2) = F(n+1) + F(n)$.

## Solution

(a) For $n = 0$: the left side is $F(0)^2 = 0$ and the right side is $F(0)F(1) = 0 \cdot 1 = 0$. So $P(0)$ holds.

(b) Assume $P(n)$, that is, $F(0)^2 + \cdots + F(n)^2 = F(n)F(n+1)$. Then

$$F(0)^2 + \cdots + F(n)^2 + F(n+1)^2 = F(n)F(n+1) + F(n+1)^2 = F(n+1)\bigl(F(n) + F(n+1)\bigr) = F(n+1)F(n+2),$$

which is $P(n+1)$. By induction $P(n)$ holds for all $n \in \mathbb{N}$. $\square$
