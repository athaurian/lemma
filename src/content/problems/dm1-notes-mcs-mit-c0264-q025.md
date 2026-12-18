---
id: "dm1-notes-mcs-mit-c0264-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 25
question_label: "7.25"
points: null
language: "en"
topics:
  - "propositional-logic"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 286 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $P$ be a propositional variable.

(a) Show how to express $\operatorname{NOT}(P)$ using $P$ and a selection from among the constant True, and the connectives XOR and AND.

The use of the constant True above is essential. To prove this, we begin with a recursive definition of XOR-AND formulas that do not use True, called the PXA formulas.

Definition. Base case: The propositional variable $P$ is a PXA formula.

Constructor cases If $R, S \in \text{PXA}$, then

- $R \text{ XOR } S$,
- $R \text{ AND } S$

are PXA's.

For example,
$$((P \text{ XOR } P) \text{ AND } P) \text{ XOR } ((P \text{ AND } P) \text{ XOR } (P \text{ XOR } P))$$
is a PXA.

(b) Prove by structural induction on the definition of PXA that every PXA formula $A$ is equivalent to $P$ or to False.

## Hint

(a) $P \text{ XOR True}$ flips the value of $P$. (b) Induct over the two constructors, keeping track of the two possible values of each subformula.

## Solution

(a) $\operatorname{NOT}(P)$ is equivalent to $\boxed{P \text{ XOR True}}$: if $P$ is true then $P \text{ XOR True}$ is false, and if $P$ is false then it is true.

(b) Prove $Q(A)$: $A$ is equivalent to $P$ or to False, by structural induction on $A \in \text{PXA}$.

Base case: $A = P$, which is equivalent to $P$.

Constructor cases: let $R, S \in \text{PXA}$ with $Q(R)$, $Q(S)$. Each of $R, S$ is equivalent to $P$ or to False.
- $R \text{ XOR } S$: evaluating on the four combinations, $P \text{ XOR } P \equiv \text{False}$, $P \text{ XOR False} \equiv P$, $\text{False XOR } P \equiv P$, $\text{False XOR False} \equiv \text{False}$. So $R \text{ XOR } S$ is equivalent to $P$ or False.
- $R \text{ AND } S$: $P \text{ AND } P \equiv P$, and any AND with False gives False. So $R \text{ AND } S$ is equivalent to $P$ or False.

By structural induction every PXA formula is equivalent to $P$ or to False.
