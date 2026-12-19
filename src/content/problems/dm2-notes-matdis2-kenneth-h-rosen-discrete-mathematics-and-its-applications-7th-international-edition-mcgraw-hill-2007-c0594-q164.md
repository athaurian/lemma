---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q164
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 164
question_label: Exercise 2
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
- dm1-notes-rosen-discrete-math-8e-c0661-q02
---
## Problem

Which of these relations on the set of all people are equivalence relations? Determine the properties of an equivalence relation that the others lack.

a) $\{(a, b) \mid a \text{ and } b \text{ are the same age}\}$

b) $\{(a, b) \mid a \text{ and } b \text{ have the same parents}\}$

c) $\{(a, b) \mid a \text{ and } b \text{ share a common parent}\}$

d) $\{(a, b) \mid a \text{ and } b \text{ have met}\}$

e) $\{(a, b) \mid a \text{ and } b \text{ speak a common language}\}$

## Hint

"Same value of an attribute" relations are automatically equivalence relations. "Share something with someone" relations usually break transitivity.

## Solution

a) Equivalence relation: reflexive, symmetric, and transitive, because it is equality of a person's age.

b) Equivalence relation: reflexive, symmetric, and transitive, because it is equality of the parent pair.

c) Not an equivalence relation. Assuming everyone has a parent it is reflexive, and it is symmetric, but it is not transitive: two half-siblings $a, b$ share one parent, $b, c$ share the other parent, yet $a$ and $c$ may share no parent.

d) Not an equivalence relation. A person has not met themself, so it is not reflexive. It is symmetric, but not transitive: $a$ may have met $b$ and $b$ may have met $c$ while $a$ has never met $c$.

e) Not an equivalence relation. It is reflexive and symmetric, but not transitive: if $a$ speaks only English, $b$ speaks English and Spanish, and $c$ speaks only Spanish, then $a\,R\,b$ and $b\,R\,c$, but not $a\,R\,c$.
