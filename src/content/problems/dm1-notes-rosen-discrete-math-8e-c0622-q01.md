---
id: dm1-notes-rosen-discrete-math-8e-c0622-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 1
question_label: '1'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q01.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 631)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q01
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q01
---

## Problem

1. List the ordered pairs in the relation $R$ from $A = \{0, 1, 2, 3, 4\}$ to $B = \{0, 1, 2, 3\}$, where $(a, b) \in R$ if and only if

   a) $a = b$. b) $a + b = 4$. c) $a > b$. d) $a \mid b$. e) $\gcd(a, b) = 1$. f) $\operatorname{lcm}(a, b) = 2$.

## Hint

List all 20 pairs in $A \times B$ and test each condition. Remember that $4 \notin B$, that $0$ divides no integer (the definition of $a \mid b$ requires $a \neq 0$), and that every nonzero $a$ divides $0$.

## Solution

The universe is $A \times B$ with $|A \times B| = 5 \cdot 4 = 20$ pairs.

a) $a = b$: $\boxed{\{(0, 0), (1, 1), (2, 2), (3, 3)\}}$ (there is no $(4, 4)$ because $4 \notin B$).

b) $a + b = 4$: $\boxed{\{(1, 3), (2, 2), (3, 1), (4, 0)\}}$.

c) $a > b$: $\boxed{\{(1, 0), (2, 0), (2, 1), (3, 0), (3, 1), (3, 2), (4, 0), (4, 1), (4, 2), (4, 3)\}}$.

d) $a \mid b$: $\boxed{\{(1, 0), (1, 1), (1, 2), (1, 3), (2, 0), (2, 2), (3, 0), (3, 3), (4, 0)\}}$. Here $a \neq 0$ is required and every nonzero $a$ divides $0$, while $0$ divides nothing.

e) $\gcd(a, b) = 1$: $\boxed{\{(0, 1), (1, 0), (1, 1), (1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2), (4, 1), (4, 3)\}}$. Note $\gcd(0, 1) = 1$ and $\gcd(0, 0) = 0$.

f) $\operatorname{lcm}(a, b) = 2$: $\boxed{\{(1, 2), (2, 1), (2, 2)\}}$. A pair with $0$ in it has lcm $0$.
