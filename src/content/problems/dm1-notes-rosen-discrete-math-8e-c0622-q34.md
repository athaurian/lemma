---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q34"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q34.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

Exercises 34–38 deal with these relations on the set of real numbers:

$R_1 = \{(a, b) \in \mathbb{R}^2 \mid a > b\}$, the greater than relation,

$R_2 = \{(a, b) \in \mathbb{R}^2 \mid a \geq b\}$, the greater than or equal to relation,

$R_3 = \{(a, b) \in \mathbb{R}^2 \mid a < b\}$, the less than relation,

$R_4 = \{(a, b) \in \mathbb{R}^2 \mid a \leq b\}$, the less than or equal to relation,

$R_5 = \{(a, b) \in \mathbb{R}^2 \mid a = b\}$, the equal to relation,

$R_6 = \{(a, b) \in \mathbb{R}^2 \mid a \neq b\}$, the unequal to relation.

34. Find

    a) $R_1 \cup R_3$. b) $R_1 \cup R_5$.

    c) $R_2 \cap R_4$. d) $R_3 \cap R_5$.

    e) $R_1 - R_2$. f) $R_2 - R_1$.

    g) $R_1 \oplus R_3$. h) $R_2 \oplus R_4$.

## Hint

Every entry is a set of pairs. Translate each expression into a predicate on the order of $a$ and $b$ (for example $R_1 \cup R_3$ is "$a > b$ or $a < b$") and simplify.

## Solution

a) $R_1 \cup R_3 = \{(a, b) \mid a > b \text{ or } a < b\} = \{(a, b) \mid a \neq b\} = \boxed{R_6}$.

b) $R_1 \cup R_5 = \{(a, b) \mid a > b \text{ or } a = b\} = \{(a, b) \mid a \geq b\} = \boxed{R_2}$.

c) $R_2 \cap R_4 = \{(a, b) \mid a \geq b \text{ and } a \leq b\} = \{(a, b) \mid a = b\} = \boxed{R_5}$.

d) $R_3 \cap R_5 = \{(a, b) \mid a < b \text{ and } a = b\} = \boxed{\emptyset}$.

e) $R_1 - R_2 = \{(a, b) \mid a > b \text{ and } a \ngeq b\} = \boxed{\emptyset}$.

f) $R_2 - R_1 = \{(a, b) \mid a \geq b \text{ and } a \ngtr b\} = \{(a, b) \mid a = b\} = \boxed{R_5}$.

g) $R_1 \oplus R_3$: since $R_1 \cap R_3 = \emptyset$, the symmetric difference is $R_1 \cup R_3 = \boxed{R_6}$.

h) $R_2 \oplus R_4$: since $R_2 \cap R_4 = R_5$, the symmetric difference is $(R_2 \cup R_4) - R_5 = \mathbb{R}^2 - R_5 = \boxed{R_6}$.
