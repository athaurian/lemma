---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q46"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q46.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q44
---

## Problem

46. Which of the 16 relations on $\{0, 1\}$, which you listed in Exercise 44, are

    a) reflexive? b) irreflexive?

    c) symmetric? d) antisymmetric?

    e) asymmetric? f) transitive?

## Hint

Check each definition against the four possible pairs of $\{0, 1\} \times \{0, 1\}$, using the numbering of Exercise 44.

## Solution

| Relation | Reflexive | Irreflexive | Symmetric | Antisymmetric | Asymmetric | Transitive |
| --- | --- | --- | --- | --- | --- | --- |
| $R_1 = \emptyset$ | no | yes | yes | yes | yes | yes |
| $R_2 = \{(0,0)\}$ | no | no | yes | yes | no | yes |
| $R_3 = \{(0,1)\}$ | no | yes | no | yes | yes | yes |
| $R_4 = \{(1,0)\}$ | no | yes | no | yes | yes | yes |
| $R_5 = \{(1,1)\}$ | no | no | yes | yes | no | yes |
| $R_6 = \{(0,0),(0,1)\}$ | no | no | no | yes | no | yes |
| $R_7 = \{(0,0),(1,0)\}$ | no | no | no | yes | no | yes |
| $R_8 = \{(0,0),(1,1)\}$ | yes | no | yes | yes | no | yes |
| $R_9 = \{(0,1),(1,0)\}$ | no | yes | yes | no | no | no |
| $R_{10} = \{(0,1),(1,1)\}$ | no | no | no | yes | no | yes |
| $R_{11} = \{(1,0),(1,1)\}$ | no | no | no | yes | no | yes |
| $R_{12} = \{(0,0),(0,1),(1,0)\}$ | no | no | yes | no | no | no |
| $R_{13} = \{(0,0),(0,1),(1,1)\}$ | yes | no | no | yes | no | yes |
| $R_{14} = \{(0,0),(1,0),(1,1)\}$ | yes | no | no | yes | no | yes |
| $R_{15} = \{(0,1),(1,0),(1,1)\}$ | no | no | yes | no | no | no |
| $R_{16} = \{(0,0),(0,1),(1,0),(1,1)\}$ | yes | no | yes | no | no | yes |

Grouped by property:

- a) reflexive: $\boxed{R_8, R_{13}, R_{14}, R_{16}}$
- b) irreflexive: $\boxed{R_1, R_3, R_4, R_9}$
- c) symmetric: $\boxed{R_1, R_2, R_5, R_8, R_9, R_{12}, R_{15}, R_{16}}$
- d) antisymmetric: $\boxed{R_1, R_2, R_3, R_4, R_5, R_6, R_7, R_8, R_{10}, R_{11}, R_{13}, R_{14}}$
- e) asymmetric: $\boxed{R_1, R_3, R_4}$
- f) transitive: $\boxed{R_1, R_2, R_3, R_4, R_5, R_6, R_7, R_8, R_{10}, R_{11}, R_{13}, R_{14}, R_{16}}$

For example, $R_9 = \{(0,1),(1,0)\}$ is not transitive because $(0,1), (1,0) \in R_9$ but $(0,0) \notin R_9$, and $R_{13}$ is not symmetric because $(0,1) \in R_{13}$ but $(1,0) \notin R_{13}$.
