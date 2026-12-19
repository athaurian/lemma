---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q178
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 178
question_label: Exercise 16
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
- dm1-notes-rosen-discrete-math-8e-c0661-q16
---
## Problem

Let $R$ be the relation on the set of ordered pairs of positive integers such that $((a, b), (c, d)) \in R$ if and only if $ad = bc$. Show that $R$ is an equivalence relation.

## Hint

For positive entries, $ad = bc$ is the same as $a/b = c/d$: compare the ratio.

## Solution

Since $b, d > 0$, $ad = bc \iff a/b = c/d$.

Reflexive: $ab = ba$.

Symmetric: if $ad = bc$, then $cb = da$.

Transitive: if $ad = bc$ and $cf = de$, multiply the first equation by $f$ and the second by $b$ to get $adf = bcf = bde$, hence $af = be$ after dividing by $d > 0$.

Hence $R$ is an equivalence relation. The class of $(a, b)$ is the set of pairs that represent the same rational number $a/b$.
