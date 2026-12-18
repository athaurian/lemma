---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q65"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 65
question_label: "Exercise 65"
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

Suppose we use Theorem 2 to form a partition $P$ from an equivalence relation $R$. What is the equivalence relation $R'$ that results if we use Theorem 2 again to form an equivalence relation from $P$?

## Hint

The partition $P$ consists of the classes of $R$. The relation built from a partition relates two elements exactly when they lie in the same block.

## Solution

The partition is $P = \{[a]_R \mid a \in A\}$, and the relation built from $P$ is
$$R' = \{(a, b) \mid a \text{ and } b \text{ lie in the same block of } P\}.$$
But $a$ and $b$ lie in the same block exactly when $[a]_R = [b]_R$, which by Theorem 1 holds exactly when $(a, b) \in R$. Hence $R' = R$. Applying Theorem 2 twice returns the original equivalence relation.
