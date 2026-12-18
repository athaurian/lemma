---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q66"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 66
question_label: "Exercise 66"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
proposed_topics:
  - "equivalence-relations"
  - "partitions"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 2
    source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 668
    excerpt: THEOREM 2 Let R be an equivalence relation on a set S. Then the equivalence classes of R form a partition of S. Conversely, given a partition {Ai ∣ i ∈ I} of the set S, there is an equivalence relation R that has the sets Ai , i ∈ I, as its equivalence classes.

---

## Problem

Suppose we use Theorem 2 to form an equivalence relation $R$ from a partition $P$. What is the partition $P'$ that results if we use Theorem 2 again to form a partition from $R$?

## Hint

From a partition, the relation relates two elements exactly when they are in the same block. The classes of that relation are the blocks you started with.

## Solution

Given the partition $P$, the relation is $R = \{(a, b) \mid a \text{ and } b \text{ lie in the same block of } P\}$. For any $a$, its equivalence class is
$$[a]_R = \{b \mid (a, b) \in R\} = \{b \mid b \text{ lies in the same block as } a\} = \text{the block of } P \text{ containing } a.$$
So the partition formed from $R$ is exactly $P$, that is, $P' = \boxed{P}$. Applying Theorem 2 twice returns the original partition.
