---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q39"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

39. Find the relations $S_i^2$ for $i = 1, 2, 3, 4, 5, 6$ where

$S_1 = \{(a, b) \in \mathbb{Z}^2 \mid a > b\}$, the greater than relation,

$S_2 = \{(a, b) \in \mathbb{Z}^2 \mid a \geq b\}$, the greater than or equal to relation,

$S_3 = \{(a, b) \in \mathbb{Z}^2 \mid a < b\}$, the less than relation,

$S_4 = \{(a, b) \in \mathbb{Z}^2 \mid a \leq b\}$, the less than or equal to relation,

$S_5 = \{(a, b) \in \mathbb{Z}^2 \mid a = b\}$, the equal to relation,

$S_6 = \{(a, b) \in \mathbb{Z}^2 \mid a \neq b\}$, the unequal to relation.

## Hint

Work over $\mathbb{Z}$, not $\mathbb{R}$. For the strict inequalities, a middle integer $b$ with $a > b > c$ exists exactly when $a - c \geq 2$. For the non-strict ones, the endpoint works as the middle element.

## Solution

$$S_1^2 = \boxed{\{(a, b) \mid a \geq b + 2\}}, \quad S_2^2 = \boxed{S_2}, \quad S_3^2 = \boxed{\{(a, b) \mid b \geq a + 2\}}, \quad S_4^2 = \boxed{S_4}, \quad S_5^2 = \boxed{S_5}, \quad S_6^2 = \boxed{\mathbb{Z}^2}.$$

- $S_1^2$: $(a, c) \in S_1^2$ iff there is an integer $b$ with $a > b > c$, which happens exactly when $a - c \geq 2$ (then $b = c + 1$). Unlike the real case, $S_1^2 \neq S_1$, since consecutive integers have no integer between them.
- $S_2^2 = S_2$: if $a \geq c$ take $b = c$, and $a \geq b \geq c$ implies $a \geq c$.
- $S_3^2$: by symmetry with $S_1^2$, $(a, c) \in S_3^2$ iff $c - a \geq 2$, that is $c \geq a + 2$.
- $S_4^2 = S_4$: if $a \leq c$ take $b = c$.
- $S_5^2 = S_5$: $a = b = c$ iff $a = c$.
- $S_6^2 = \mathbb{Z}^2$: for any $(a, c)$, if $a \neq c$ pick $b$ different from both, and if $a = c$ pick $b \neq a$. The integers are infinite, so such $b$ exists.
