---
id: dm1-notes-rosen-discrete-math-8e-c0622-q49
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 49
question_label: '49'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q49.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q47
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q47
---

## Problem

$\ast$ 49. How many relations are there on a set with $n$ elements that are

    a) symmetric? b) antisymmetric?

    c) asymmetric? d) irreflexive?

    e) reflexive and symmetric?

    f) neither reflexive nor irreflexive?

## Hint

Count entries in the $n \times n$ matrix of the relation. A pair $(a, b)$ with $a \neq b$ is paired with its mirror $(b, a)$: count the choices for each such two-cell block and for each diagonal cell separately.

## Solution

There are $n^2$ ordered pairs: $n$ diagonal pairs $(a, a)$ and $n(n-1)/2$ unordered off-diagonal pairs $\{a, b\}$.

a) Symmetric. Each diagonal cell is free (2 choices) and each off-diagonal block is determined by one choice for the pair (both, or neither, 2 choices). Count $2^{n} \cdot 2^{n(n-1)/2} = \boxed{2^{n(n+1)/2}}$.

b) Antisymmetric. Each diagonal cell is free (2 choices), and for each off-diagonal pair the options are $(a, b)$ only, $(b, a)$ only, or neither, 3 choices. Count $\boxed{2^{n} \cdot 3^{n(n-1)/2}}$.

c) Asymmetric. Diagonal cells must be absent, and each off-diagonal pair has the same 3 choices as in b). Count $\boxed{3^{n(n-1)/2}}$.

d) Irreflexive. Every diagonal cell is absent, all $n(n-1)$ off-diagonal cells are free. Count $\boxed{2^{n(n-1)}}$.

e) Reflexive and symmetric. Diagonal cells are forced present, and each off-diagonal block is both-or-neither. Count $\boxed{2^{n(n-1)/2}}$.

f) Neither reflexive nor irreflexive. The reflexive relations number $2^{n(n-1)}$ (diagonal forced) and the irreflexive ones also $2^{n(n-1)}$. By inclusion-exclusion the neither count is $\boxed{2^{n^2} - 2 \cdot 2^{n(n-1)}}$.

For $n = 3$ these give $64$, $216$, $27$, $64$, $8$, and $384$, matching a brute-force check of the $512$ relations on a 3-element set.
