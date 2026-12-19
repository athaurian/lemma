---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q172
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 172
question_label: Exercise 10
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q10
---
## Problem

Suppose that $A$ is a nonempty set and $R$ is an equivalence relation on $A$. Show that there is a function $f$ with $A$ as its domain such that $(x, y) \in R$ if and only if $f(x) = f(y)$.

## Hint

Map each element to its own equivalence class.

## Solution

Define $f : A \to \mathcal{P}(A)$ by $f(x) = [x]_R = \{y \in A : (x, y) \in R\}$.

If $(x, y) \in R$, then for every $z$, $z\,R\,x \iff z\,R\,y$ by symmetry and transitivity, so $[x]_R = [y]_R$ and $f(x) = f(y)$.

Conversely, if $f(x) = f(y)$, then $y \in [y]_R = [x]_R$, which means $(x, y) \in R$.

Hence $(x, y) \in R$ if and only if $f(x) = f(y)$.
