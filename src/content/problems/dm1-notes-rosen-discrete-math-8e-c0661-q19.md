---
id: dm1-notes-rosen-discrete-math-8e-c0661-q19
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 19
question_label: Exercise 19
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
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q181
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q181
---

## Problem

Let $R$ be the relation on the set of all URLs (or Web addresses) such that $x\,R\,y$ if and only if the Web page at $x$ is the same as the Web page at $y$. Show that $R$ is an equivalence relation.

## Hint

The relation is defined by equality of the Web page behind each URL. Treat that page as a value attached to the URL.

## Solution

Let $P(x)$ be the Web page located at URL $x$. Then $x\,R\,y$ exactly when $P(x) = P(y)$.

- **Reflexive:** $P(x) = P(x)$, so $x\,R\,x$.
- **Symmetric:** if $P(x) = P(y)$, then $P(y) = P(x)$.
- **Transitive:** if $P(x) = P(y)$ and $P(y) = P(z)$, then $P(x) = P(z)$.

Therefore $R$ is an equivalence relation. Its classes are the sets of URLs that point to the same Web page.
