---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q182
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 182
question_label: Exercise 20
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
- dm1-notes-rosen-discrete-math-8e-c0661-q20
---
## Problem

Let $R$ be the relation on the set of all people who have visited a particular Web page such that $x\,R\,y$ if and only if person $x$ and person $y$ have followed the same set of links starting at this Web page (going from Web page to Web page until they stop using the Web). Show that $R$ is an equivalence relation.

## Hint

"Same set of followed links" is equality of a set.

## Solution

For each person $x$, let $L(x)$ be the set of links followed starting at the page. Then $x\,R\,y \iff L(x) = L(y)$, and equality of sets is reflexive, symmetric, and transitive, namely $L(x) = L(x)$, $L(x) = L(y)$ implies $L(y) = L(x)$, and $L(x) = L(y)$ together with $L(y) = L(z)$ implies $L(x) = L(z)$.

Hence $R$ is an equivalence relation.
