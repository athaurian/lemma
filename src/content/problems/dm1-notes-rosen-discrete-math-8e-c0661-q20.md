---
id: dm1-notes-rosen-discrete-math-8e-c0661-q20
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 20
question_label: Exercise 20
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q182
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q182
---

## Problem

Let $R$ be the relation on the set of all people who have visited a particular Web page such that $x\,R\,y$ if and only if person $x$ and person $y$ have followed the same set of links starting at this Web page (going from Web page to Web page until they stop using the Web). Show that $R$ is an equivalence relation.

## Hint

Attach to each person the set of links they followed. The relation says those sets are equal.

## Solution

For a person $x$, let $L(x)$ be the set of links followed starting at the given Web page. Then $x\,R\,y$ exactly when $L(x) = L(y)$.

- **Reflexive:** $L(x) = L(x)$, so $x\,R\,x$.
- **Symmetric:** if $L(x) = L(y)$, then $L(y) = L(x)$.
- **Transitive:** if $L(x) = L(y)$ and $L(y) = L(z)$, then $L(x) = L(z)$.

Therefore $R$ is an equivalence relation. Its classes are the groups of people who followed exactly the same set of links.
