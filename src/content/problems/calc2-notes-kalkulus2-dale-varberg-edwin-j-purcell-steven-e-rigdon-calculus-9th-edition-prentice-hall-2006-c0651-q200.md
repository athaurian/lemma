---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q200"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-concepts-test"
question_number: 200
question_label: "Concepts Test 11"
points: null
language: "en"
topics:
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $T=e^{x}\sin x$ gives the temperature at a point $(x,y)$ in the plane, then a heat-seeking object would move away from the origin in the direction $\mathbf{i}$.

## Hint

Compute $\nabla T=e^{x}(\sin x+\cos x)\,\mathbf{i}$ and check its sign at several values of $x$.

## Solution

False. Since $T$ does not depend on $y$,
$$\nabla T=e^{x}(\sin x+\cos x)\,\mathbf{i}.$$
At the origin this is indeed $\mathbf{i}$, but at $x=\pi$ it equals $-e^{\pi}\mathbf{i}$, so there the object moves in the $-\mathbf{i}$ direction, toward the origin. The direction of motion is not always $\mathbf{i}$, nor always away from the origin.
