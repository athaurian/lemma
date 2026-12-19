---
id: dm1-notes-rosen-discrete-math-8e-c0622-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 2
question_label: '2'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q02.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)
has_diagram: true
has_illegible: false
references:
- kind: example
  label: Example 4
  source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
  page: 631
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q02
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q02
---

## Problem

2. a) List all the ordered pairs in the relation $R = \{(a, b) \mid a \text{ divides } b\}$ on the set $\{1, 2, 3, 4, 5, 6\}$.

   b) Display this relation graphically, as was done in Example 4.

   c) Display this relation in tabular form, as was done in Example 4.

## Hint

For each $a \in \{1, \dots, 6\}$, the second coordinates are the multiples of $a$ that do not exceed $6$. In the graph, draw an arrow $a \to b$ for each pair and a loop at $a$ for $(a, a)$.

## Solution

a) Testing $a \mid b$ for $1 \le a, b \le 6$:
$$R = \boxed{\{(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (2, 2), (2, 4), (2, 6), (3, 3), (3, 6), (4, 4), (5, 5), (6, 6)\}}.$$
There are $6 + 3 + 2 + 1 + 1 + 1 = 14$ pairs.

b) The directed graph of $R$, with an arrow $a \to b$ for each $(a, b) \in R$ and a loop at each vertex:

![Directed graph of the divisibility relation on {1,2,3,4,5,6}](/diagrams/dm1-notes-rosen-discrete-math-8e-c0622-q02-fig1.svg)

c) Tabular form, with a $\times$ in row $a$ and column $b$ when $(a, b) \in R$:

| $a \backslash b$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | $\times$ | $\times$ | $\times$ | $\times$ | $\times$ | $\times$ |
| 2 | | $\times$ | | $\times$ | | $\times$ |
| 3 | | | $\times$ | | | $\times$ |
| 4 | | | | $\times$ | | |
| 5 | | | | | $\times$ | |
| 6 | | | | | | $\times$ |
