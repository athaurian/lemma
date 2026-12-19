---
id: dm1-notes-rosen-discrete-math-8e-c0622-q29
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 29
question_label: '29'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q29
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q29
---

## Problem

29. Suppose that the function $f$ from $A$ to $B$ is a one-to-one correspondence. Let $R$ be the relation that equals the graph of $f$. That is, $R = \{(a, f(a)) \mid a \in A\}$. What is the inverse relation $R^{-1}$?

## Hint

Swap each pair. Since $f$ is a bijection, every $b \in B$ is $f(a)$ for exactly one $a$.

## Solution

$$R^{-1} = \{(f(a), a) \mid a \in A\} = \boxed{\{(b, f^{-1}(b)) \mid b \in B\}}.$$

This is the graph of the inverse function $f^{-1}$ from $B$ to $A$. The one-to-one correspondence guarantees that $f^{-1}$ is a well-defined function. Each $b \in B$ occurs as a second coordinate of exactly one pair of $R$.
