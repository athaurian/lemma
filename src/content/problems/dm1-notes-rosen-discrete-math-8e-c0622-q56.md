---
id: dm1-notes-rosen-discrete-math-8e-c0622-q56
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 56
question_label: '56'
points: null
language: en
topics:
- functions-and-sequences
- proof-methods
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q54
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q54
---

## Problem

56. Show that the relation $R$ on a set $A$ is reflexive if and only if the complementary relation $\overline{R}$ is irreflexive.

## Hint

$(a, a) \in \overline{R}$ is the negation of $(a, a) \in R$. A universal statement and its negation swap.

## Solution

For every $a \in A$, $(a, a) \in \overline{R} \iff (a, a) \notin R$.

$R$ is reflexive iff $\forall a\,((a, a) \in R)$. This is equivalent to $\forall a\,((a, a) \notin \overline{R})$, which is exactly the statement that $\overline{R}$ is irreflexive.

Reading the equivalence backwards gives the converse.
