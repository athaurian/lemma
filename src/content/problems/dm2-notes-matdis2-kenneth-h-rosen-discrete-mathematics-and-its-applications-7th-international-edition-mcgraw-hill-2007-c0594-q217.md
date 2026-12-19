---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q217
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 217
question_label: Exercise 55
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q55
---
## Problem

Find the smallest equivalence relation on the set $\{a, b, c, d, e\}$ containing the relation $\{(a, b), (a, c), (d, e)\}$.

## Hint

Take the equivalence closure: the relation whose classes are the connected components of the links $a \sim b$, $a \sim c$, $d \sim e$.

## Solution

Any equivalence relation containing $(a, b)$ and $(a, c)$ must relate $a, b, c$ pairwise, and any relation containing $(d, e)$ must relate $d$ and $e$. So the smallest one has classes $\{a, b, c\}$ and $\{d, e\}$, namely
$$\{(a,a), (a,b), (a,c), (b,a), (b,b), (b,c), (c,a), (c,b), (c,c), (d,d), (d,e), (e,d), (e,e)\}.$$
This relation is reflexive, symmetric, and transitive and contains the given pairs, so it is the smallest such relation.
