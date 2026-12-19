---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q216
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 216
question_label: Exercise 54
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
- dm1-notes-rosen-discrete-math-8e-c0661-q54
---
## Problem

Suppose that $R_1$ and $R_2$ are equivalence relations on a set $A$. Let $P_1$ and $P_2$ be the partitions that correspond to $R_1$ and $R_2$, respectively. Show that $R_1 \subseteq R_2$ if and only if $P_1$ is a refinement of $P_2$.

## Hint

Blocks of $P_i$ are the equivalence classes of $R_i$, and $(x, y) \in R_i$ exactly when $x$ and $y$ share a block.

## Solution

($\Rightarrow$) Assume $R_1 \subseteq R_2$. Take a block $B$ of $P_1$, say $B = [a]_{R_1}$. For $x \in B$ we have $(a, x) \in R_1 \subseteq R_2$, so $x \in [a]_{R_2}$, a block of $P_2$. Hence $B \subseteq [a]_{R_2}$.

($\Leftarrow$) Assume every block of $P_1$ is contained in a block of $P_2$. If $(x, y) \in R_1$, then $x$ and $y$ lie in one block $B$ of $P_1$, and $B \subseteq C$ for some block $C$ of $P_2$, so $x$ and $y$ lie in $C$, that is, $(x, y) \in R_2$.
