---
id: dm1-notes-rosen-discrete-math-8e-c0622-q40
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 40
question_label: '40'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)
has_diagram: false
has_illegible: false
references:
- kind: example
  label: Example 21
  source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
  page: 630
  excerpt: EXAMPLE 21 Constructing S ◦ R. ◂ Composing the Parent Relation with Itself Let R be the relation on the set of all people such that (a, b) ∈ R if person a is a parent of person b. Then (a, c) ∈ R ◦ R if and only if there is a person b such that (a, b) ∈ R and (b, c) ∈ R, that is, if and only if there is a person b such that a is a parent of b and b is a parent of c. In other words, (a, c) ∈ R ◦ R if and only if a is a ◂ grandparent of c. The powers of a relation R can be recursively deﬁned from the deﬁnition of a composite of two relations.
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q38
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q38
---

## Problem

40. Let $R$ be the parent relation on the set of all people (see Example 21). When is an ordered pair in the relation $R^3$?

## Hint

$R^2$ relates a person to their grandparents. Compose once more.

## Solution

$(a, c) \in R^3$ iff there is a person $b$ with $(a, b) \in R^2$ and $(b, c) \in R$.

Since $R^2$ is the grandparent relation, $a$ is a grandparent of $b$ and $b$ is a parent of $c$. Equivalently, there is a chain $a \to b \to d \to c$ of parent links, so an ordered pair $(a, c)$ belongs to $R^3$ exactly when $a$ is a great-grandparent of $c$.

In general, $R^n$ is the relation "is an $n$-times-great-grandparent of" (an ancestor $n$ generations above), because $R^{n+1} = R^n \circ R$ extends a chain of $n$ parent links by one more link.
