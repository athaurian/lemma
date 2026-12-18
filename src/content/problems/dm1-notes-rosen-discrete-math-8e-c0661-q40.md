---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q40"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 40
question_label: "Exercise 40"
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
    id: dm1-notes-rosen-discrete-math-8e-c0661-q16
---

## Problem

a) What is the equivalence class of $(1, 2)$ with respect to the equivalence relation in Exercise 16?

b) Give an interpretation of the equivalence classes for the equivalence relation $R$ in Exercise 16. [Hint: Look at the ratio $a/b$ corresponding to $(a, b)$.]

## Hint

In Exercise 16, $(a, b) \sim (c, d)$ exactly when $ad = bc$, which means $a/b = c/d$. Compute the ratio for $(1, 2)$ and describe all pairs with that ratio.

## Solution

a) $(1, 2)$ has ratio $1/2$, so
$$[(1, 2)] = \{(c, d) \mid d = 2c\} = \boxed{\{(c, 2c) \mid c \in \mathbb{Z}^+\}}.$$
For example, $(1, 2), (2, 4), (3, 6)$ are all in the class.

b) The ratio $a/b$ is constant on each class and differs between classes. Each class is the set of positive integer pairs representing one positive rational number,
$$Q_r = \{(a, b) \in \mathbb{Z}^+ \times \mathbb{Z}^+ \mid a/b = r\},$$
so the classes are in one-to-one correspondence with the positive rational numbers, each rational being represented by infinitely many equivalent fractions.
