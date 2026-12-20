---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-concepts-test"
question_number: 7
question_label: "Concepts Test 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

The field $\mathbf{F}(x, y, z) = (2x + 2y)\mathbf{i} + 2x\mathbf{j} + yz^2\mathbf{k}$ is conservative.

## Hint

Check $N_z = P_y$.

## Solution

False. Here $M = 2x + 2y$, $N = 2x$, $P = yz^2$, so
$$\frac{\partial N}{\partial z} = 0 \quad\text{but}\quad \frac{\partial P}{\partial y} = z^2.$$
These are not equal, so the field is not conservative.
