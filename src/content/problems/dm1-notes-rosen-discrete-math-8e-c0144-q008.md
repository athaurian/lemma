---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q008"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q008.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Suppose that $A = \{2, 4, 6\}$, $B = \{2, 6\}$, $C = \{4, 6\}$, and $D = \{4, 6, 8\}$. Determine which of these sets are subsets of which other of these sets.

## Hint

Check each of the ordered pairs of sets: $X \subseteq Y$ exactly when every element of $X$ appears in $Y$.

## Solution

Compare the elements of each set with every other set:

$B = \{2, 6\} \subseteq A$ and $C = \{4, 6\} \subseteq A$; $C \subseteq D = \{4, 6, 8\}$. No other containments hold: $B \nsubseteq C$ and $C \nsubseteq B$ (each has an element the other lacks), $B \nsubseteq D$ because $2 \notin D$, $D \nsubseteq A$ because $8 \notin A$, and $A$ is not a subset of any of $B$, $C$, $D$.

So the subset relations are $\boxed{B \subseteq A}$, $\boxed{C \subseteq A}$, and $\boxed{C \subseteq D}$.
