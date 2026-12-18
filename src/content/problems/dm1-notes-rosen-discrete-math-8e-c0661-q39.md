---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q39"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 39
question_label: "Exercise 39"
points: null
language: "en"
topics:
  - "functions-and-sequences"
proposed_topics:
  - "equivalence-relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0661-q15
---

## Problem

a) What is the equivalence class of $(1, 2)$ with respect to the equivalence relation in Exercise 15?

b) Give an interpretation of the equivalence classes for the equivalence relation $R$ in Exercise 15. [Hint: Look at the difference $a - b$ corresponding to $(a, b)$.]

## Hint

In Exercise 15, $(a, b) \sim (c, d)$ exactly when $a - b = c - d$. Compute the difference for $(1, 2)$ and describe all pairs with that difference.

## Solution

a) $(1, 2)$ has difference $1 - 2 = -1$, so
$$[(1, 2)] = \{(c, d) \mid c + d = d + c \text{ and } c - d = -1\} = \boxed{\{(c, c + 1) \mid c \in \mathbb{Z}^+\}}.$$
For example, $(1, 2), (2, 3), (3, 4)$ and $(5, 6)$ are all in the class.

b) The map $(a, b) \mapsto a - b$ is constant on each class and takes different values on different classes. Each class is a diagonal of the grid of positive integer pairs,
$$D_k = \boxed{\{(a, b) \in \mathbb{Z}^+ \times \mathbb{Z}^+ \mid a - b = k\}},$$
and the classes are in one-to-one correspondence with the integers $k$.
