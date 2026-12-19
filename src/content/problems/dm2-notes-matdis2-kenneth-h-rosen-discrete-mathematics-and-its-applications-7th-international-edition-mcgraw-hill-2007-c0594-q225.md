---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q225
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 225
question_label: Exercise 63
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q63
---
## Problem

Do we necessarily get an equivalence relation when we form the transitive closure of the symmetric closure of the reflexive closure of a relation?

## Hint

Track the three properties through the three closure steps.

## Solution

Yes. Let $R$ be a relation on $A$.

The reflexive closure $r(R)$ is reflexive. The symmetric closure $s(r(R))$ keeps all diagonal pairs and is symmetric. The transitive closure $t(s(r(R)))$ is transitive and still reflexive.

It is also symmetric: if $(x, y)$ is in the closure, there is a path $x = v_0, v_1, \ldots, v_k = y$ in $s(r(R))$. Every edge $(v_{i-1}, v_i)$ has its reverse $(v_i, v_{i-1})$ in $s(r(R))$, so reversing the path gives a path from $y$ to $x$, hence $(y, x)$ is in the closure.

So the result is reflexive, symmetric, and transitive, an equivalence relation. It is the equivalence closure of $R$.
