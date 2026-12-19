---
id: dm1-notes-rosen-discrete-math-8e-c0622-q10
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 10
question_label: '10'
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q10
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q10
---

## Problem

10. Give an example of a relation on a set that is

    a) both symmetric and antisymmetric.

    b) neither symmetric nor antisymmetric.

## Hint

For a relation to be both symmetric and antisymmetric, every related pair must be of the form $(a, a)$. To be neither, include one symmetric pair $(a, b), (b, a)$ with $a \neq b$ and one lopsided pair.

## Solution

a) On $A = \{1, 2\}$, let $R = \boxed{\{(1, 1)\}}$.

- Symmetric. The only pair is $(1, 1)$, and its reverse is itself.
- Antisymmetric. If $(a, b), (b, a) \in R$ then $a = b = 1$.
- Indeed, a relation is both symmetric and antisymmetric exactly when all its pairs have equal entries, that is, when it is a subset of the identity relation. The empty relation also works.

b) On $A = \{1, 2, 3\}$, let $R = \boxed{\{(1, 2), (2, 1), (2, 3)\}}$.

- Not symmetric: $(2, 3) \in R$ but $(3, 2) \notin R$.
- Not antisymmetric: $(1, 2) \in R$ and $(2, 1) \in R$ with $1 \neq 2$.
