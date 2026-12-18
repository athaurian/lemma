---
id: dm1-notes-rosen-discrete-math-8e-c0622-q35
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 35
question_label: '35'
points: null
language: en
topics:
- functions-and-sequences
- sets
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q35.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0622-q37
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q37
- dm1-notes-rosen-discrete-math-8e-c0622-q36
references:
  - kind: problem
    label: Exercise 34
    id: dm1-notes-rosen-discrete-math-8e-c0622-q34

---

## Problem

35. Find

    a) $R_2 \cup R_4$. b) $R_3 \cup R_6$.

    c) $R_3 \cap R_6$. d) $R_4 \cap R_6$.

    e) $R_3 - R_6$. f) $R_6 - R_3$.

    g) $R_2 \oplus R_6$. h) $R_3 \oplus R_5$.

(Here $R_1, \dots, R_6$ are the relations on $\mathbb{R}$ defined in Exercise 34.)

## Hint

Use the same predicate translation as in Exercise 34. For the differences, negate the subtracted predicate. Note that $a \geq b$ or $a \leq b$ always holds.

## Solution

a) $R_2 \cup R_4 = \{(a, b) \mid a \geq b \text{ or } a \leq b\} = \boxed{\mathbb{R}^2}$, the universal relation (every pair satisfies at least one).

b) $R_3 \cup R_6 = \{(a, b) \mid a < b \text{ or } a \neq b\} = \{(a, b) \mid a \neq b\} = \boxed{R_6}$, since $a < b$ implies $a \neq b$.

c) $R_3 \cap R_6 = \{(a, b) \mid a < b \text{ and } a \neq b\} = \boxed{R_3}$.

d) $R_4 \cap R_6 = \{(a, b) \mid a \leq b \text{ and } a \neq b\} = \{(a, b) \mid a < b\} = \boxed{R_3}$.

e) $R_3 - R_6 = \{(a, b) \mid a < b \text{ and } a = b\} = \boxed{\emptyset}$.

f) $R_6 - R_3 = \{(a, b) \mid a \neq b \text{ and } a \geq b\} = \{(a, b) \mid a > b\} = \boxed{R_1}$.

g) $R_2 \oplus R_6$: the pairs in exactly one of $a \geq b$, $a \neq b$. If $a = b$ then $a \geq b$ holds and $a \neq b$ fails, so $(a, a)$ is included. If $a \neq b$ then $a \geq b$ holds exactly when $a > b$, so those pairs are excluded. Hence $R_2 \oplus R_6 = \boxed{R_5}$.

h) $R_3 \oplus R_5$: since $R_3 \cap R_5 = \emptyset$, this is $R_3 \cup R_5 = \{(a, b) \mid a < b \text{ or } a = b\} = \{(a, b) \mid a \leq b\} = \boxed{R_4}$.
