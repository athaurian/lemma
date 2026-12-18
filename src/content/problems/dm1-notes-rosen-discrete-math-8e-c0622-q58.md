---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q58"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 58
question_label: "58"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q58.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

58. Let $R$ be the relation on the set $\{1, 2, 3, 4, 5\}$ containing the ordered pairs $(1, 1), (1, 2), (1, 3), (2, 3), (2, 4), (3, 1), (3, 4), (3, 5), (4, 2), (4, 5), (5, 1), (5, 2)$, and $(5, 4)$. Find

    a) $R^2$. b) $R^3$. c) $R^4$. d) $R^5$.

## Hint

Compute powers successively with $R^{n+1} = R^n \circ R$: $(a, c) \in R^{n+1}$ iff some $b$ has $(a, b) \in R^n$ and $(b, c) \in R$.

## Solution

a) $R^2 = R \circ R$ consists of all pairs $(a, c)$ for which some $b$ satisfies $(a, b) \in R$ and $(b, c) \in R$. Carrying this out gives all 25 pairs of $\{1, \dots, 5\}^2$ except $(2, 3)$ and $(4, 5)$:
$$R^2 = \boxed{\{(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (2, 1), (2, 2), (2, 4), (2, 5), (3, 1), (3, 2), (3, 3), (3, 4), (3, 5), (4, 1), (4, 2), (4, 3), (4, 4), (5, 1), (5, 2), (5, 3), (5, 4), (5, 5)\}}.$$

b) $R^3 = R^2 \circ R = \boxed{\{1, 2, 3, 4, 5\} \times \{1, 2, 3, 4, 5\}}$, the universal relation on the set.

c) $R^4 = R^3 \circ R = \boxed{\{1, 2, 3, 4, 5\}^2}$.

d) $R^5 = R^4 \circ R = \boxed{\{1, 2, 3, 4, 5\}^2}$.

Once the universal relation appears it stays, since composing it with $R$ (which is nonempty) gives it back. Both missing pairs of $R^2$ are recovered at the next step, for example $(2, 3)$ via $(2, 1) \in R^2$ and $(1, 3) \in R$.
