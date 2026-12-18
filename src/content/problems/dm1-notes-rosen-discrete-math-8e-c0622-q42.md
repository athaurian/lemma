---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q42"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 42
question_label: "42"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

42. Let $R_1$ and $R_2$ be the "divides" and "is a multiple of" relations on the set of all positive integers, respectively. That is, $R_1 = \{(a, b) \mid a \text{ divides } b\}$ and $R_2 = \{(a, b) \mid a \text{ is a multiple of } b\}$. Find

    a) $R_1 \cup R_2$. b) $R_1 \cap R_2$.

    c) $R_1 - R_2$. d) $R_2 - R_1$.

    e) $R_1 \oplus R_2$.

## Hint

On positive integers, $a$ is a multiple of $b$ exactly when $b$ divides $a$, so $R_2 = R_1^{-1}$. Also $a \mid b$ and $b \mid a$ together force $a = b$.

## Solution

Note first that $R_2 = \{(a, b) \mid b \mid a\} = R_1^{-1}$, and $R_1 \cap R_2 = \{(a, b) \mid a \mid b \text{ and } b \mid a\} = \{(a, a) \mid a \in \mathbb{Z}^+\}$.

a) $R_1 \cup R_2 = \boxed{\{(a, b) \mid a \mid b \text{ or } b \mid a\}}$, the comparability relation: one of $a, b$ divides the other.

b) $R_1 \cap R_2 = \boxed{\{(a, b) \mid a = b\}}$, the equality relation on $\mathbb{Z}^+$.

c) $R_1 - R_2 = \boxed{\{(a, b) \mid a \mid b \text{ and } a \neq b\}}$, the proper divisibility relation ($a$ is a proper divisor of $b$).

d) $R_2 - R_1 = \boxed{\{(a, b) \mid b \mid a \text{ and } a \neq b\}}$, the proper multiple relation ($b$ is a proper divisor of $a$).

e) $R_1 \oplus R_2 = \boxed{\{(a, b) \mid a \neq b \text{ and } (a \mid b \text{ or } b \mid a)\}}$, comparability of distinct elements.
