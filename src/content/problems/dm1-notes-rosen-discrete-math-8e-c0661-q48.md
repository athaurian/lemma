---
id: dm1-notes-rosen-discrete-math-8e-c0661-q48
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 48
question_label: Exercise 48
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
- equivalence-relations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q48.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q210
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q210
---

## Problem

List the ordered pairs in the equivalence relations produced by these partitions of $\{a, b, c, d, e, f, g\}$.

a) $\{a, b\}, \{c, d\}, \{e, f, g\}$

b) $\{a\}, \{b\}, \{c, d\}, \{e, f\}, \{g\}$

c) $\{a, b, c, d\}, \{e, f, g\}$

d) $\{a, c, e, g\}, \{b, d\}, \{f\}$

## Hint

The relation is the union of $A \times A$ over the blocks $A$ of the partition. Two letters are related exactly when they are in the same block.

## Solution

a)
$$
\begin{gathered}
(a,a), (a,b), (b,a), (b,b),\\
(c,c), (c,d), (d,c), (d,d),\\
(e,e), (e,f), (e,g), (f,e), (f,f), (f,g), (g,e), (g,f), (g,g).
\end{gathered}
$$

b)
$$
\boxed{(a,a), (b,b), (c,c), (c,d), (d,c), (d,d), (e,e), (e,f), (f,e), (f,f), (g,g)}.
$$

c)
$$
\begin{gathered}
(a,a), (a,b), (a,c), (a,d), (b,a), (b,b), (b,c), (b,d),\\
(c,a), (c,b), (c,c), (c,d), (d,a), (d,b), (d,c), (d,d),\\
(e,e), (e,f), (e,g), (f,e), (f,f), (f,g), (g,e), (g,f), (g,g).
\end{gathered}
$$

d)
$$
\begin{gathered}
(a,a), (a,c), (a,e), (a,g), (c,a), (c,c), (c,e), (c,g),\\
(e,a), (e,c), (e,e), (e,g), (g,a), (g,c), (g,e), (g,g),\\
(b,b), (b,d), (d,b), (d,d), (f,f).
\end{gathered}
$$
