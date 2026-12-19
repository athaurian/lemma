---
id: dm1-notes-rosen-discrete-math-8e-c0661-q54
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 54
question_label: Exercise 54
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
- equivalence-relations
difficulty: 3
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q216
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q216
---

## Problem

Suppose that $R_1$ and $R_2$ are equivalence relations on a set $A$. Let $P_1$ and $P_2$ be the partitions that correspond to $R_1$ and $R_2$, respectively. Show that $R_1 \subseteq R_2$ if and only if $P_1$ is a refinement of $P_2$.

## Hint

Each block of $P_i$ is an equivalence class of $R_i$. For one direction, a pair $(a, b) \in R_1$ puts $b$ in the $R_1$ class of $a$. For the other, a block of $P_1$ lies inside a block of $P_2$.

## Solution

Recall that the blocks of $P_i$ are the classes $[a]_{R_i}$, and $b \in [a]_{R_i}$ exactly when $(a, b) \in R_i$.

($\Rightarrow$) Suppose $R_1 \subseteq R_2$. Let $B \in P_1$, say $B = [a]_{R_1}$. For $x \in B$ we have $(a, x) \in R_1 \subseteq R_2$, so $x \in [a]_{R_2} \in P_2$. Hence $B \subseteq [a]_{R_2}$, and every block of $P_1$ is contained in a block of $P_2$.

($\Leftarrow$) Suppose $P_1$ is a refinement of $P_2$. Let $(a, b) \in R_1$. Then $b \in [a]_{R_1}$, and $[a]_{R_1}$ is contained in some block of $P_2$. That block contains $a$, so it is $[a]_{R_2}$, and therefore $b \in [a]_{R_2}$, that is, $(a, b) \in R_2$.

This proves $R_1 \subseteq R_2$ if and only if $P_1$ is a refinement of $P_2$.
