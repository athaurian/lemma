---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 584 / book p. 570)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Consider a round-robin tournament among $n$ players (labeled $a_1, a_2, a_3, \ldots, a_n$) where $a_1$ beats $a_2$, $a_2$ beats $a_3$, $a_3$ beats $a_4$, ..., $a_{n-1}$ beats $a_n$, and $a_n$ beats $a_1$. Compute the "power" of each player, showing that they all have the same power; then determine that common power. [Hint: Use a computer to study the cases $n = 3, 4, 5, 6$; then make a conjecture and prove your conjecture to be true.]

## Hint

In this cyclic tournament each player has exactly one win (one 1-step connection) and exactly one 2-step connection, since the winner they beat has itself exactly one win.

## Solution

Let the indices be read modulo $n$, so $a_i$ beats $a_{i+1}$. The vertex matrix has $m_{i,i+1} = 1$ and all other entries $0$ in row $i$. Hence:
- 1-step connections from $a_i$: exactly one, to $a_{i+1}$.
- 2-step connections from $a_i$: the only path of length two starting at $a_i$ is $a_i \to a_{i+1} \to a_{i+2}$, so exactly one.

The power of $a_i$ is the total number of 1-step and 2-step connections from it, so every player has power $2$, independent of $n$ (for $n \ge 3$). Direct computation for $n = 3, 4, 5, 6$ gives all powers equal to $2$ in each case, confirming the conjecture.
