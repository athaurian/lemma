---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 10
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(c) determine whether the statement is true or false, and justify your answer. Assume that $U_1\Sigma_1V_1^T$ is a reduced singular value decomposition of an $m \times n$ matrix of rank $k$.

(a) $U_1$ has size $m \times k$.

(b) $\Sigma_1$ has size $k \times k$.

(c) $V_1$ has size $k \times n$.

## Hint

In $A = U_1\Sigma_1V_1^T$ the middle factor is $k \times k$, and the two outer factors multiply to the $m \times n$ shape.

## Solution

(a) True. $U_1$ has one column per nonzero singular value, so it is $m \times k$.

(b) True. $\Sigma_1$ is the $k \times k$ diagonal matrix of the nonzero singular values.

(c) False. $V_1^T$ is $k \times n$, so $V_1$ is $n \times k$, not $k \times n$.
