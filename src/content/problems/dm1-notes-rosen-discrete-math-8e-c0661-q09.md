---
id: dm1-notes-rosen-discrete-math-8e-c0661-q09
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 9
question_label: Exercise 9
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
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 669 / book p. 646)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q171
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q171
---

## Problem

Suppose that $A$ is a nonempty set, and $f$ is a function that has $A$ as its domain. Let $R$ be the relation on $A$ consisting of all ordered pairs $(x, y)$ such that $f(x) = f(y)$.

a) Show that $R$ is an equivalence relation on $A$.

b) What are the equivalence classes of $R$?

## Hint

The defining condition compares the single value $f(x)$ with $f(y)$, so each of the three properties reduces to an equality. For part b), ask which elements of $A$ produce a given value of $f$.

## Solution

a) $R$ is the relation $x\,R\,y \iff f(x) = f(y)$.

- **Reflexive:** $f(x) = f(x)$ for every $x \in A$.
- **Symmetric:** if $f(x) = f(y)$, then $f(y) = f(x)$.
- **Transitive:** if $f(x) = f(y)$ and $f(y) = f(z)$, then $f(x) = f(z)$.

So $R$ is an equivalence relation.

b) For each value $b$ in the range of $f$, the equivalence class of any $x$ with $f(x) = b$ is
$$[x] = \{y \in A \mid f(y) = b\} = \boxed{f^{-1}(\{b\})}.$$
The classes are exactly the nonempty preimages of the elements of the range of $f$, and they partition $A$.
