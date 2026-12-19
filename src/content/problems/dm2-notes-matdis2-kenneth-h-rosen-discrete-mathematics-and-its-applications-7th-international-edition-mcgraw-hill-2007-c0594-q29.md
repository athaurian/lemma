---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q29
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 29
question_label: Exercise 29
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q29
---

## Problem

Suppose that the function $f$ from $A$ to $B$ is a one-to-one correspondence. Let $R$ be the relation that equals the graph of $f$. That is, $R = \{(a, f(a)) \mid a \in A\}$. What is the inverse relation $R^{-1}$?

## Hint

Swap the two entries of every pair in the graph of $f$, and use that a one-to-one correspondence is invertible.

## Solution

$R^{-1} = \{(f(a), a) \mid a \in A\}$, which is the graph of $f^{-1}$: since $f$ is a bijection, every $b \in B$ equals $f(a)$ for exactly one $a \in A$, so

$$R^{-1} = \{(b, f^{-1}(b)) \mid b \in B\}.$$