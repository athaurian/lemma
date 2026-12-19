---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q171
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 171
question_label: Exercise 9
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q09
---
## Problem

Suppose that $A$ is a nonempty set, and $f$ is a function that has $A$ as its domain. Let $R$ be the relation on $A$ consisting of all ordered pairs $(x, y)$ such that $f(x) = f(y)$.

a) Show that $R$ is an equivalence relation on $A$.

b) What are the equivalence classes of $R$?

## Hint

$R$ identifies points with the same image under $f$. Its classes are the preimages of the values in the range.

## Solution

a) Reflexive: $f(x) = f(x)$, so $(x, x) \in R$. Symmetric: $f(x) = f(y)$ implies $f(y) = f(x)$. Transitive: $f(x) = f(y)$ and $f(y) = f(z)$ give $f(x) = f(z)$.

b) For $x \in A$, the class is
$$[x] = \{y \in A : f(y) = f(x)\} = f^{-1}(\{f(x)\}).$$
Equivalently, the classes are the nonempty preimages $f^{-1}(\{b\})$ for $b$ in the range of $f$, and they form a partition of $A$.
