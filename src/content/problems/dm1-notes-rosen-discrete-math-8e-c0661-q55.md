---
id: dm1-notes-rosen-discrete-math-8e-c0661-q55
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 55
question_label: Exercise 55
points: null
language: en
topics:
- functions-and-sequences
- sets
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q55.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q217
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q217
---

## Problem

Find the smallest equivalence relation on the set $\{a, b, c, d, e\}$ containing the relation $\{(a, b), (a, c), (d, e)\}$.

## Hint

If an equivalence relation contains $(a, b)$ and $(a, c)$, then $a$, $b$, $c$ must all be in the same class. The smallest such relation is the one whose classes are the connected components of the given pairs.

## Solution

In any equivalence relation containing the pairs, $a \sim b$ and $a \sim c$ force $a, b, c$ into one class, and $d \sim e$ forces $d, e$ into another class. So the smallest relation has classes $\{a, b, c\}$ and $\{d, e\}$, namely
$$
\boxed{\{a, b, c\} \times \{a, b, c\} \cup \{d, e\} \times \{d, e\}}.
$$
Listing the pairs:
$$
\begin{gathered}
(a,a), (a,b), (a,c), (b,a), (b,b), (b,c), (c,a), (c,b), (c,c),\\
(d,d), (d,e), (e,d), (e,e).
\end{gathered}
$$
