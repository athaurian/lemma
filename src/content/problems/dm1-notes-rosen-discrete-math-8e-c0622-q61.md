---
id: dm1-notes-rosen-discrete-math-8e-c0622-q61
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 61
question_label: '61'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: short-answer
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q59
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q59
---

## Problem

61. Suppose that the relation $R$ is irreflexive. Is $R^2$ necessarily irreflexive? Give a reason for your answer.

## Hint

$(a, a) \in R^2$ iff there is some $b$ with $(a, b) \in R$ and $(b, a) \in R$. Irreflexivity of $R$ says nothing about such 2-cycles.

## Solution

No. On $A = \{1, 2\}$ let $R = \{(1, 2), (2, 1)\}$. Then $R$ is irreflexive, but $(1, 2), (2, 1) \in R$ give $(1, 1) \in R^2$ (and $(2, 2) \in R^2$ as well).

In general, $R^2$ is irreflexive exactly when $R$ contains no 2-cycle $(a, b), (b, a)$ with $b \neq a$, which irreflexivity alone does not prevent.
