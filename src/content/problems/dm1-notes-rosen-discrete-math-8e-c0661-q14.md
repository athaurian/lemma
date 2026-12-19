---
id: dm1-notes-rosen-discrete-math-8e-c0661-q14
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 14
question_label: Exercise 14
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q176
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q176
---

## Problem

Let $R$ be the relation consisting of all pairs $(x, y)$ such that $x$ and $y$ are strings of uppercase and lowercase English letters with the property that for every positive integer $n$, the $n$th characters in $x$ and $y$ are the same letter, either uppercase or lowercase. Show that $R$ is an equivalence relation.

## Hint

"Same letter, either uppercase or lowercase" means the two characters are equal after converting both to lowercase. So $R$ compares the fully lowercased strings.

## Solution

For a string $x$, let $\ell(x)$ be the string obtained by replacing every uppercase letter with its lowercase version. The condition on every positive integer $n$ can hold only when $x$ and $y$ have the same length, and then it says exactly that $\ell(x) = \ell(y)$. So $x\,R\,y \iff \ell(x) = \ell(y)$.

- **Reflexive:** $\ell(x) = \ell(x)$, so $x\,R\,x$.
- **Symmetric:** if $\ell(x) = \ell(y)$, then $\ell(y) = \ell(x)$.
- **Transitive:** if $\ell(x) = \ell(y)$ and $\ell(y) = \ell(z)$, then $\ell(x) = \ell(z)$.

Therefore $R$ is an equivalence relation.
