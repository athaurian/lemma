---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q119"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 68
question_label: "68"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q119.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

68. Assume that $a \in A$, where $A$ is a set. Which of these statements are true and which are false, where all sets shown are ordinary sets, and not multisets. Explain each answer.

a) $\{a, a\} \cup \{a, a, a\} = \{a, a, a, a, a\}$

b) $\{a, a\} \cup \{a, a, a\} = \{a\}$

c) $\{a, a\} \cap \{a, a, a\} = \{a, a\}$

d) $\{a, a\} \cap \{a, a, a\} = \{a\}$

e) $\{a, a, a\} - \{a, a\} = \{a\}$

## Hint

In an ordinary set repeated elements collapse: $\{a, a\} = \{a\}$. Rewrite every set on both sides without repetitions first.

## Solution

In ordinary sets repetition is invisible: $\{a, a\} = \{a\}$ and $\{a, a, a\} = \{a\}$ (and $\{a,a,a,a,a\} = \{a\}$).

a) True: both sides equal $\{a\}$.

b) True: $\{a\} \cup \{a\} = \{a\}$.

c) True: $\{a\} \cap \{a\} = \{a\} = \{a, a\}$ as sets.

d) True: $\{a\} \cap \{a\} = \{a\}$.

e) False: $\{a\} - \{a\} = \emptyset$, not $\{a\}$.
